import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { promises as fs } from 'fs';
import path from 'path';

const app = express();
const port = 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// RBAC config for hardcoded models
const permissions = {
  user: {
    create: ['admin'],
    read:   ['admin', 'manager'],
    update: ['admin'],
    delete: ['admin']
  },
  product: {
    create: ['admin', 'manager'],
    read:   ['admin', 'manager', 'user'],
    update: ['admin', 'manager'],
    delete: ['admin']
  }
};

function checkPermission(resource: string, action: string) {
  return (req, res, next) => {
    const role = req.header('x-user-role');
    console.log(`[RBAC CHECK] role="${role}" | resource="${resource}" | action="${action}" | allowed=[${permissions[resource][action].join(", ")}]`);
    if (permissions[resource][action].includes(role)) {
      return next();
    }
    return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
  };
}

//---PRISMA CRUD---

app.post('/api/product', checkPermission('product','create'), async (req, res) => {
  try {
    const { title, price, createdBy } = req.body;
    const user= await prisma.user.findUnique({where: {id: parseInt(createdBy)}});
    if(!user){
        return res.status(400).json({error: 'No such user exists for createdBy.'});
    }
    const product= await prisma.product.create({
      data: { title, price: parseFloat(price), createdBy: parseInt(createdBy) }
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create product.' });
  }
});

app.get('/api/product', checkPermission('product','read'), async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

app.get('/api/product/:id', checkPermission('product','read'), async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(req.params.id) }
  });
  product ? res.json(product) : res.status(404).json({ error: 'Not found' });
});

app.put('/api/product/:id', checkPermission('product','update'), async (req, res) => {
  try {
    const { title, price } = req.body;
    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: { title, price: parseFloat(price) }
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product.' });
  }
});

app.delete('/api/product/:id', checkPermission('product','delete'), async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product.' });
  }
});

app.post('/api/user', checkPermission('user','create'), async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = await prisma.user.create({
      data: { name, email, role }
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create user.' });
  }
});

app.get('/api/user', checkPermission('user', 'read'), async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.get('/api/user/:id', checkPermission('user','read'), async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: parseInt(req.params.id) }
  });
  user ? res.json(user) : res.status(404).json({ error: 'Not found' });
});

app.put('/api/user/:id', checkPermission('user','update'), async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const user = await prisma.user.update({
      where: { id: parseInt(req.params.id) },
      data: { name, email, role }
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user.' });
  }
});

app.delete('/api/user/:id', checkPermission('user','delete'), async (req, res) => {
  try {
    await prisma.user.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
});

// --- MODELS ENDPOINTS ---
app.post('/models', async (req, res) => {
  const model = req.body;
  if (!model || !model.name) {
    return res.status(400).json({ error: 'Model must have a name!' });
  }
  const modelsDir = path.join(process.cwd(), './models');
  const filePath = path.join(modelsDir, `${model.name}.json`);
  try {
    await fs.writeFile(filePath, JSON.stringify(model, null, 2), 'utf-8');
    res.json({ message: `Model ${model.name} saved successfully.` });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Failed to save model.' });
  }
});

app.get('/models', async (req, res) => {
  const modelsDir = path.join(process.cwd(), './models');
  try {
    const files = await fs.readdir(modelsDir);
    const modelFiles = files.filter(file => file.endsWith('.json'));
    const models = [];
    for (const file of modelFiles) {
      const data = await fs.readFile(path.join(modelsDir, file), 'utf-8');
      models.push(JSON.parse(data));
    }
    res.json(models);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Failed to read models.' });
  }
});

// --- DYNAMIC CRUD (IN-MEMORY) WITH RBAC & OWNER LOGIC ---
const dynamicPermissions = {
  create: ['admin', 'user'],
  read:   ['admin', 'user'],
  update: ['admin'],
  delete: ['admin']
};

function dynamicCheckPermission(action) {
  return (req, res, next) => {
    const role = req.header('x-user-role');
    if (dynamicPermissions[action].includes(role)) {
      return next();
    }
    return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
  };
}

function ownerOnly(ownerField) {
  return (req, res, next) => {
    const role = req.header('x-user-role');
    const userId = req.header('x-user-id');
    if (role === 'admin') return next();
    const obj = req.dataStore?.find(d => d.id === parseInt(req.params.id));
    if (obj && ownerField && obj[ownerField] === userId) {
      return next();
    }
    return res.status(403).json({ error: 'Forbidden: not owner/admin' });
  };
}

async function registerDynamicCrudRoutes() {
  const modelsDir = path.join(process.cwd(), './models');
  const files = await fs.readdir(modelsDir);
  const modelFiles = files.filter(file => file.endsWith('.json'));

  for (const file of modelFiles) {
    const raw = await fs.readFile(path.join(modelsDir, file), 'utf-8');
    const model = JSON.parse(raw);
    const modelName = model.name.toLowerCase();
    const ownerField = model.ownerField || null;
    let dataStore = [];

    app.use(`/api/${modelName}/:id`, (req, res, next) => {
      req.dataStore = dataStore;
      next();
    });

    // CREATE
    app.post(`/api/${modelName}`,
      dynamicCheckPermission('create'),
      (req, res) => {
        const newObj = { id: dataStore.length + 1, ...req.body };
        dataStore.push(newObj);
        res.json(newObj);
      }
    );

    // READ ALL
    app.get(`/api/${modelName}`,
      dynamicCheckPermission('read'),
      (req, res) => res.json(dataStore)
    );

    // READ ONE
    app.get(`/api/${modelName}/:id`,
      dynamicCheckPermission('read'),
      (req, res) => {
        const obj = dataStore.find(d => d.id === parseInt(req.params.id));
        obj ? res.json(obj) : res.status(404).json({ error: 'Not found' });
      }
    );

    // UPDATE
    app.put(`/api/${modelName}/:id`,
      dynamicCheckPermission('update'),
      ownerField ? ownerOnly(ownerField) : (req, res, next) => next(),
      (req, res) => {
        const idx = dataStore.findIndex(d => d.id === parseInt(req.params.id));
        if (idx === -1) return res.status(404).json({ error: 'Not found' });
        dataStore[idx] = { ...dataStore[idx], ...req.body };
        res.json(dataStore[idx]);
      }
    );

    // DELETE
    app.delete(`/api/${modelName}/:id`,
      dynamicCheckPermission('delete'),
      ownerField ? ownerOnly(ownerField) : (req, res, next) => next(),
      (req, res) => {
        const idx = dataStore.findIndex(d => d.id === parseInt(req.params.id));
        if (idx === -1) return res.status(404).json({ error: 'Not found' });
        dataStore.splice(idx, 1);
        res.json({ message: 'Deleted' });
      }
    );
  }
}
registerDynamicCrudRoutes();

app.get('/', (req, res) => {
  res.send("Hi from backend!");
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

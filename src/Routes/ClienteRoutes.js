// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const ClienteController = require('../Controllers/ClienteController'); // Renomeado para clienteController

// ============================================================
// DEFINIÇÃO DAS ROTAS
// Cada rota chama uma função específica do Controller
// ============================================================

// IMPORTANTE: rotas mais específicas devem vir ANTES das genéricas!
// '/categoria/:cat' deve vir antes de '/:id'

// GET /clientes - Listar todos os clientes // Rota alterada para /clientes
router.get('/', ClienteController.listarTodos);

// GET /clientes/categoria/:categoria - Buscar por categoria // Rota alterada para /clientes/categoria/:categoria
router.get('/categoria/:categoria', ClienteController.buscarPorCategoria);

// GET /clientes/:id - Buscar cliente específico por ID // Rota alterada para /clientes/:id
router.get('/:id', ClienteController.buscarPorId);

// POST /clientes - Criar novo cliente // Rota alterada para POST /clientes
router.post('/', ClienteController.criar);

// PUT /clientes/:id - Atualizar cliente completo // Rota alterada para PUT /clientes/:id
router.put('/:id', ClienteController.atualizar);

// DELETE /clientes/:id - Deletar cliente // Rota alterada para DELETE /clientes/:id
router.delete('/:id', ClienteController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
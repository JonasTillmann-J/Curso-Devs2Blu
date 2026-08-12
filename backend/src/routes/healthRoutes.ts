import {Request, Response } from 'express';
import { pool } from '../database';

const express = require("express");
const router = express.Router();

// Rota de health para saber o status do sistema
router.get('/health', (request: Request, response: Response) => {
    return response.status(200), response.json({ message: 'Servidor Está Saudavel' })
});

router.post('/insert_users', async (request: Request, response: Response) => {
    const { nome, idade, email } = request.body;
    try {
        const result = await pool.query( 'INSERT INTO usuarios (nome, idade, email) VALUES ($1, $2, $3) RETURNING *', [nome, idade, email] );
        return response.status(201).json(result.rows[0]); }
    
    catch (error) {
        console.log(error);
        return response.status(500).json({ message: 'Erro ao inserir usuário' });
    } 
});

module.exports = router;
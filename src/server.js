const express=require('express');
const cors=require('cors');

const app=express();
const PORT=3000;

app.use(cors());
app.use(express.json());

const leituras = [
  {
    id: 1,
    data: '2026-04-20',
    hora: '08:00',
    estacao: 'EM-MIRANDOPÓLIS-01',
    temperatura_c: 24.5,
    umidade_pct: 71
  },
  {
    id: 2,
    data: '2026-04-20',
    hora: '12:00',
    estacao: 'EM-MIRANDOPÓLIS-01',
    temperatura_c: 29.1,
    umidade_pct: 58
  },
  {
    id: 3,
    data: '2026-04-20',
    hora: '18:00',
    estacao: 'EM-MIRANDOPÓLIS-01',
    temperatura_c: 25.8,
    umidade_pct: 67
  }
];

app.get('/', (req, res)=> {
    res.json({
        mensagem: 'API da estação meteorológica está no ar.',
        rotas:{
            inicio: 'GET /',
            leituras: 'GET /api/leituras'
        }
    });
});

app.get('/api/leituras' , (req, res)=> {
    res.json(leituras);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);

});
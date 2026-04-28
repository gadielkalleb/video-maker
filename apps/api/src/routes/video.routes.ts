import { Router } from 'express';
import { authMiddleware } from '../middleware/auth.middleware.js';
import { SupabaseService } from '../services/supabase.service.js';

const router = Router();
const supabase = new SupabaseService();

// Todas as rotas requerem autenticação
router.use(authMiddleware);

// POST /api/video/generate
router.post('/generate', async (req: any, res) => {
  try {
    const userId = req.user.id;
    const { inputText, duration, language } = req.body;

    // Validação básica
    if (!inputText || typeof inputText !== 'string') {
      return res.status(400).json({ error: 'Campo inputText é obrigatório' });
    }

    if (inputText.length < 50 || inputText.length > 500) {
      return res.status(400).json({ 
        error: 'O texto deve ter entre 50 e 500 caracteres' 
      });
    }

    // Criar job no Supabase
    const jobId = await supabase.createJob(userId, {
      inputText,
      duration: duration || 30,
      language: language || 'pt-BR',
    });

    // TODO: Iniciar processamento em background
    console.log(`📝 Job criado: ${jobId} para usuário ${userId}`);

    res.json({ 
      jobId, 
      status: 'processing',
      message: 'Vídeo sendo gerado. Use /status/:jobId para acompanhar.'
    });
  } catch (error: any) {
    console.error('Erro em /generate:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/video/status/:jobId
router.get('/status/:jobId', async (req: any, res) => {
  try {
    const userId = req.user.id;
    const { jobId } = req.params;

    const job = await supabase.getJob(jobId, userId);
    res.json(job);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// GET /api/video/list
router.get('/list', async (req: any, res) => {
  try {
    const userId = req.user.id;
    const jobs = await supabase.listUserJobs(userId);
    res.json({ jobs });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;


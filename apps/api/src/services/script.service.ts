import OpenAI from 'openai';

export interface Scene {
  text: string;
  visualDescription: string;
  duration: number;
}

export interface VideoScript {
  title: string;
  scenes: Scene[];
  totalDuration: number;
}

export class ScriptService {
  private openai: OpenAI;

  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY não configurada');
    }
    
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateScript(
    inputText: string,
    duration: number,
    language: string = 'pt-BR'
  ): Promise<VideoScript> {
    const numScenes = this.calculateScenes(duration);
    const languageMap: Record<string, string> = {
      'pt-BR': 'português brasileiro',
      'en-US': 'English',
      'es-ES': 'español',
    };

    const prompt = `Você é um roteirista especializado em vídeos promocionais curtos para e-commerce e negócios B2B.

TAREFA: Criar um roteiro de vídeo promocional de ${duration} segundos.

DESCRIÇÃO DO PRODUTO/SERVIÇO:
"${inputText}"

REQUISITOS:
- Exatamente ${numScenes} cenas
- Tom comercial, persuasivo e direto
- Foco em benefícios e call-to-action
- Idioma: ${languageMap[language] || 'português brasileiro'}
- Cada cena deve ter entre 15-25 palavras (para caber em ${Math.round(duration / numScenes)}s de narração)

FORMATO DE SAÍDA (JSON):
{
  "title": "Título do vídeo (max 60 caracteres)",
  "scenes": [
    {
      "text": "Texto da narração (15-25 palavras)",
      "visualDescription": "Descrição do visual para essa cena (ex: 'produto em destaque, fundo azul gradiente')",
      "duration": ${Math.round(duration / numScenes)}
    }
  ],
  "totalDuration": ${duration}
}

Retorne APENAS o JSON, sem explicações adicionais.`;

    const response = await this.openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em marketing digital e copywriting para vídeos promocionais.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('GPT-4 retornou resposta vazia');
    }

    const script: VideoScript = JSON.parse(content);
    
    // Validação
    if (!script.scenes || script.scenes.length === 0) {
      throw new Error('Script gerado não contém cenas');
    }

    console.log(`✅ Script gerado: ${script.scenes.length} cenas, ${script.totalDuration}s`);
    return script;
  }

  private calculateScenes(duration: number): number {
    // 15s = 2 cenas, 30s = 3-4 cenas, 60s = 5-6 cenas
    if (duration <= 15) return 2;
    if (duration <= 30) return 3;
    return Math.min(6, Math.ceil(duration / 10));
  }
}


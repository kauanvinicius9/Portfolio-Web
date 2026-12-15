import { Router, Request, Response } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";

const router = Router();

const fifteenMinutesMS = 15 * 60 * 1000;

// Limite de tentativas de mensagem
const contactLimit = rateLimit ({
    windowMs: fifteenMinutesMS,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: "Muitas tentativas" }
});

// Validação dos campos de mensagem
const contactSchema = z.object({
    name: z.string().trim().min(3, "Nome muito curto"),
    email: z.string().trim().email("Email inválido"),
    message: z.string().trim().min(10, "Mensagem muito curta")
});

router.post("/contact", contactLimit, (req: Request, res: Response) => {
    const parsed = contactSchema.safeParse(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            message: "Dados inválidos",
            errors: parsed.error.flatten().fieldErrors,
        });
    }

    // Envio de e-mail ou persistência da mensagem
    return res.status(200).json({
        message: "Mensagem enviada",
        data: parsed.data,
    });
});

export default router;

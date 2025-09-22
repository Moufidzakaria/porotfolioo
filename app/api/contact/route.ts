import { NextRequest, NextResponse } from 'next/server';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';

// MongoDB Contact Schema
const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, default: 'new', enum: ['new', 'read', 'replied'] },
});

const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

// Connect to MongoDB
async function connectDB() {
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio');
    }
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw new Error('Database connection failed');
  }
}

// Email transporter configuration
function createTransporter() {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

// Validation function
function validateContactData(data: any) {
  const { name, email, subject, message } = data;

  if (!name || name.length < 2) {
    return { isValid: false, error: 'Le nom doit contenir au moins 2 caractères' };
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { isValid: false, error: 'Adresse email invalide' };
  }

  if (!subject || subject.length < 5) {
    return { isValid: false, error: 'Le sujet doit contenir au moins 5 caractères' };
  }

  if (!message || message.length < 10) {
    return { isValid: false, error: 'Le message doit contenir au moins 10 caractères' };
  }

  return { isValid: true };
}

// POST handler for contact form
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate data
    const validation = validateContactData(body);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Save to database
    const contact = new Contact({
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      subject: body.subject.trim(),
      message: body.message.trim(),
    });

    await contact.save();

    // Send email notification (if configured)
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const transporter = createTransporter();

        // Email to yourself (notification)
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: 'moufidzakaria92@gmail.com',
          subject: `Nouveau message de ${body.name} - ${body.subject}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2563eb;">Nouveau message depuis votre portfolio</h2>
              
              <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Nom:</strong> ${body.name}</p>
                <p><strong>Email:</strong> ${body.email}</p>
                <p><strong>Sujet:</strong> ${body.subject}</p>
              </div>

              <div style="background: white; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
                <h3 style="margin-top: 0;">Message:</h3>
                <p style="white-space: pre-wrap;">${body.message}</p>
              </div>

              <div style="margin-top: 20px; padding: 15px; background: #eff6ff; border-radius: 8px;">
                <p style="margin: 0; color: #1d4ed8;">
                  <strong>Date:</strong> ${new Date().toLocaleString('fr-FR')}
                </p>
              </div>
            </div>
          `,
        });

        // Auto-reply to sender
        await transporter.sendMail({
          from: process.env.SMTP_USER,
          to: body.email,
          subject: 'Confirmation de réception - Zakaria Moufid',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #2563eb;">Merci pour votre message !</h2>
              
              <p>Bonjour ${body.name},</p>
              
              <p>J'ai bien reçu votre message concernant "<strong>${body.subject}</strong>" et je vous en remercie.</p>
              
              <p>Je m'efforce de répondre à tous les messages dans les plus brefs délais, généralement sous 24-48h.</p>
              
              <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Récapitulatif de votre message :</strong></p>
                <p style="white-space: pre-wrap; margin-top: 10px;">${body.message}</p>
              </div>
              
              <p>À très bientôt !</p>
              
              <div style="margin-top: 30px; padding: 20px; background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; border-radius: 8px;">
                <p style="margin: 0;"><strong>Zakaria Moufid</strong></p>
                <p style="margin: 5px 0 0 0;">Développeur Full-Stack</p>
                <p style="margin: 5px 0 0 0;">📧 moufidzakaria92@gmail.com</p>
              </div>
            </div>
          `,
        });
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
        // Don't fail the request if email fails, just log the error
      }
    }

    return NextResponse.json(
      { 
        message: 'Message envoyé avec succès',
        id: contact._id 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact API error:', error);
    
    return NextResponse.json(
      { error: 'Erreur serveur lors de l\'envoi du message' },
      { status: 500 }
    );
  }
}

// GET handler for retrieving messages (optional - for admin use)
export async function GET(request: NextRequest) {
  try {
    // This endpoint could be protected with authentication in production
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    await connectDB();

    const query = status ? { status } : {};
    const skip = (page - 1) * limit;

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Contact.countDocuments(query);

    return NextResponse.json({
      contacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });

  } catch (error) {
    console.error('Get contacts error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la récupération des messages' },
      { status: 500 }
    );
  }
}

const Message = require('../models/Message');
const sendMail = require('../utils/mailer');

const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Create Contact Message
exports.create = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const errors = {};

        if (!name?.trim() || name.length > 80) {
            errors.name = 'Enter your name';
        }

        if (!ok.test(email || '')) {
            errors.email = 'Enter a valid email';
        }

        if (!subject?.trim() || subject.length > 120) {
            errors.subject = 'Enter a subject';
        }

        if (!message?.trim() || message.length < 10 || message.length > 3000) {
            errors.message = 'Message must be 10–3000 characters';
        }

        if (Object.keys(errors).length) {
            return res.status(400).json({
                message: 'Please fix the highlighted fields',
                errors
            });
        }

        // Save message in MongoDB
        const doc = await Message.create({
            name: name.trim(),
            email,
            subject: subject.trim(),
            message: message.trim()
        });

        // Send notification email
        sendMail(doc)
            .then(() => {
                console.log('Notification email delivered to provider');
            })
            .catch((error) => {
                console.error('Mail failed:', error.message);
            });

        return res.status(201).json({ ok: true });

    } catch (error) {
        console.error('Contact form error:', error);

        return res.status(500).json({
            ok: false,
            message: 'Internal server error'
        });
    }
};

// Get All Messages
exports.list = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        return res.json(messages);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Delete Message
exports.remove = async (req, res) => {
    try {
        await Message.findByIdAndDelete(req.params.id);
        return res.json({ ok: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
};

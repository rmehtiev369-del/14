const express = require('express');
const app = express();
const PORT = 3000;


app.use(express.json());

// 1
app.get('/echo', (req, res) => {
    const text = req.query.text || '';
    res.json({ text: text });
});

// 2
app.get('/length', (req, res) => {
    const text = req.query.text || '';
    res.json({ length: text.length });
});

// 3
app.get('/reverse', (req, res) => {
    const text = req.query.text || '';
    const reversed = text.split('').reverse().join('');
    res.json({ reversed: reversed });
});

//  4
app.get('/case', (req, res) => {
    const text = req.query.text || '';
    const type = req.query.type || '';
    
    let result = text;
    if (type === 'upper') {
        result = text.toUpperCase();
    } else if (type === 'lower') {
        result = text.toLowerCase();
    }
    
    res.json({ result: result });
});

// 5
app.get('/count-chars', (req, res) => {
    const text = req.query.text || '';
    const char = req.query.char || '';
    
    let count = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === char) {
            count++;
        }
    }
    
    res.json({ count: count });
});

// 6
app.post('/trim', (req, res) => {
    const text = req.body.text || '';
    const trimmed = text.trim();
    res.json({ trimmed: trimmed });
});

// 7
app.put('/replace', (req, res) => {
    const text = req.body.text || '';
    const search = req.body.search || '';
    const replace = req.body.replace || '';
    
    // Используем глобальную замену через регулярное выражение
    const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const result = text.replace(regex, replace);
    
    res.json({ result: result });
});

// ===================== 8. Проверка палиндрома =====================
app.get('/palindrome', (req, res) => {
    const text = req.query.text || '';
    
    // Убираем пробелы и приводим к нижнему регистру
    const cleaned = text.toLowerCase().replace(/\s/g, '');
    const reversed = cleaned.split('').reverse().join('');
    const isPalindrome = cleaned === reversed;
    
    res.json({ isPalindrome: isPalindrome });
});

// ===================== 9. Разбиение на слова =====================
app.get('/words', (req, res) => {
    const text = req.query.text || '';
    
    // Разбиваем по пробелам и фильтруем пустые строки
    const words = text.split(' ').filter(word => word.length > 0);
    
    res.json({ words: words });
});

// ===================== 10. Склейка строк =====================
app.post('/concat', (req, res) => {
    const strings = req.body.strings || [];
    const separator = req.body.separator || ' ';
    
    const result = strings.join(separator);
    
    res.json({ result: result });
});

// 11
app.get('/caesar', (req, res) => {
    let text = req.query.text || '';
    let shift = parseInt(req.query.shift) || 0;
    const action = req.query.action || 'encode';
    
    // Для декодирования сдвиг меняем на отрицательный
    if (action === 'decode') {
        shift = -shift;
    }
    
    let result = '';
    
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        
        // Проверяем, является ли символ латинской буквой
        if (char.match(/[a-z]/i)) {
            const code = text.charCodeAt(i);
            
            // Для заглавных букв (A-Z)
            if (code >= 65 && code <= 90) {
                let shifted = ((code - 65 + shift) % 26 + 26) % 26;
                result += String.fromCharCode(shifted + 65);
            }
            // Для строчных букв (a-z)
            else if (code >= 97 && code <= 122) {
                let shifted = ((code - 97 + shift) % 26 + 26) % 26;
                result += String.fromCharCode(shifted + 97);
            }
        } else {
            result += char;
        }
    }
    
    res.json({ result: result });
});

// 12
app.get('/char-stats', (req, res) => {
    const text = req.query.text || '';
    const lowerText = text.toLowerCase();
    
    const stats = {};
    
    for (let i = 0; i < lowerText.length; i++) {
        const char = lowerText[i];
        if (stats[char]) {
            stats[char]++;
        } else {
            stats[char] = 1;
        }
    }
    
    res.json({ stats: stats });
});

//13
app.get('/validate-email', (req, res) => {
    const email = req.query.email || '';
    
    // Простое регулярное выражение для проверки email
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    const isValid = emailRegex.test(email);
    
    res.json({ isValid: isValid });
});

// 14 
app.get('/random-string', (req, res) => {
    const length = parseInt(req.query.length) || 10;
    let charset = req.query.charset || 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    
    let randomString = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        randomString += charset[randomIndex];
    }
    
    res.json({ randomString: randomString });
});

//15
app.put('/regex-replace', (req, res) => {
    const text = req.body.text || '';
    const pattern = req.body.pattern || '';
    const replacement = req.body.replacement || '';
    
    try {
        // Создаём регулярное выражение из переданного паттерна
        const regex = new RegExp(pattern, 'g');
        const result = text.replace(regex, replacement);
        res.json({ result: result });
    } catch (error) {
        // Если регулярное выражение некорректное, возвращаем исходный текст
        res.json({ result: text });
    }
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
});
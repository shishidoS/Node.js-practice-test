const nodeMailer = require('nodemailer');

const html =`

<h1>こんいちは</h1>
<p>メールのテストです</p>
<p>宍戸です</p>`;

async function mainFn() {
    const transporter = nodeMailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: 'taku441010@gmail.com',
            pass: 'rmis tmga ftny edpo'
        }
    });

    const info = {
        from: 'Codershishido10/3<taku441010@gmail.com>',
        to: 'taku441010@gmail.com',
        subject: 'Javascriptで送ってます',
        html: html
    };

    try {
        const result = await transporter.sendMail(info);
        console.log('メール送信成功:', result.messageId);
    } catch (error) {
        console.error('メール送信失敗:', error);
    }
}

mainFn().catch((error) => console.log(error));

import chalk from "chalk";

const promptQRCode = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QRCODE"),

    },
    {
        name:"type",
        description:chalk.yellow("Escolha entre o tipo de QRCOD(1-Normal ou 2 terminal)"),
    
    pattern: /^[1-2]$/,
    message: chalk.red.italic("Escolha entre 1 e 2"),
    required: true,
    },
];


export default promptQRCode
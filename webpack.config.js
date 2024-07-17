const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = {
    mode: "production",
    entry: "./app/app.jsx", // входная точка - исходный файл
    output: {
        path: path.resolve(__dirname, "dist"), // путь к каталогу выходных файлов - папка dist
        filename: "bundle.js", // название создаваемого файла
        publicPath: "/"
    },
    module: {
        rules: [   // загрузчик для jsx
            {
                test: /\.jsx?$/, // определяем тип файлов
                exclude: /node_modules/, // исключаем из обработки папку node_modules
                loader: "babel-loader", // определяем загрузчик
                options: {
                    presets: ["@babel/preset-react"] // используемые плагины
                }
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }
        ]
    },
    plugins: [
        new CleanWebpackPlugin(), // очищает каталог dist перед каждой сборкой
        new HtmlWebpackPlugin({
            template: "./index.html", // путь к вашему HTML шаблону
            filename: "index.html"
        })
    ]
};

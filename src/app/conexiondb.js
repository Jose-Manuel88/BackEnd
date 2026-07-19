const { Sequelize, DataTypes, Model } = require('sequelize');

// Conexión a la base de datos
const sequelize = new Sequelize('tinta_y_papel', 'root', '12345', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
});

// 1. Modelo Categorias
class Categorias extends Model {}
Categorias.init({
    Id_categoria: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Nombre: { type: DataTypes.STRING, allowNull: false }
}, { sequelize, modelName: 'Categorias', tableName: 'Categorias', timestamps: false });

// 2. Modelo Motivos
class Motivos extends Model {}
Motivos.init({
    Id_motivos: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Nombre: { type: DataTypes.STRING, allowNull: false },
    Descripcion: { type: DataTypes.TEXT },
    Imagen: { type: DataTypes.STRING }
}, { sequelize, modelName: 'Motivos', tableName: 'Motivos', timestamps: false });

// 3. Modelo Producto
class Producto extends Model {}
Producto.init({
    Id_producto: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Nombre: { type: DataTypes.STRING, allowNull: false },
    Descripcion: { type: DataTypes.TEXT },
    Stock: { type: DataTypes.INTEGER, allowNull: false },
    Precio: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    Imagen: { type: DataTypes.STRING },
    Fk_categoria: { type: DataTypes.INTEGER }
}, { sequelize, modelName: 'Producto', tableName: 'Producto', timestamps: false });

// 4. Modelo Paquete
class Paquete extends Model {}
Paquete.init({
    Id_paquete: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    Fk_motivo: { type: DataTypes.INTEGER },
    Fk_producto: { type: DataTypes.INTEGER },
    Fk_id_rol_usuario: { type: DataTypes.INTEGER }
}, { sequelize, modelName: 'Paquete', tableName: 'Paquete', timestamps: false });

// Verificar conexión
async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
testConnection();

// Exportar todos los modelos
module.exports = { Categorias, Motivos, Producto, Paquete };
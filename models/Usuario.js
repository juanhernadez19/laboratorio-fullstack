const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Usuario = sequelize.define("Usuario", {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    unique: true, 
    allowNull: false 
  },
  edad: { 
    type: DataTypes.INTEGER 
  }
}, {
  tableName: "usuarios",
  timestamps: false
});

module.exports = Usuario;



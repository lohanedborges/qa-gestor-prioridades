import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

export const Ticket = sequelize.define('Ticket', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT, allowNull: false },
  tipo_cliente: { 
    type: DataTypes.ENUM('GRATUITO', 'BASICO', 'PREMIUM'),
    allowNull: false
  },
  status: { 
    type: DataTypes.ENUM('PENDENTE', 'CLASSIFICADO'),
    allowNull: false,
    defaultValue: 'PENDENTE'
  },
  urgencia_calculada: {
    type: DataTypes.ENUM('BAIXA', 'MEDIA', 'ALTA', 'CRITICA'),
    allowNull: true
  }
}, {
  tableName: 'tickets',
  underscored: true
});

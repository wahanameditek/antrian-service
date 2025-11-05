import { DataTypes, Model } from "sequelize";
import { hookModel } from "./hook-model.js";
import { uuidv7 } from "uuidv7";
import moment from "moment";
import sequelizeInstance from "@adameds/model-sdk/instance";

export default class LayarAntrianPoliModel extends Model {}

LayarAntrianPoliModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    uuid: {
      type: DataTypes.STRING(255),
      primaryKey: true,
      defaultValue: function () {
        return uuidv7();
      },
      allowNull: false,
      unique: true,
    },
    faskesUuid: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    lokasiUuid: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    layarAntrianUuid: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: function () {
        return moment().unix();
      },
    },
    updatedAt: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    deletedAt: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    sequelize: sequelizeInstance,
    modelName: "LayarAntrianPoli",
    tableName: "layar_antrian_poli",
    underscored: true,
    timestamps: false,
    hooks: hookModel,
  }
);


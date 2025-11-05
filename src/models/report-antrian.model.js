import { DataTypes, Model } from "sequelize";
import { hookModel } from "./hook-model.js";
import { uuidv7 } from "uuidv7";
import moment from "moment";
import sequelizeInstance from "@adameds/model-sdk/instance";

export default class ReportAntrianModel extends Model {}

ReportAntrianModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    uuid: {
      type: DataTypes.STRING(255),
      defaultValue: function () {
        return uuidv7();
      },
      allowNull: false,
      unique: true,
    },
    faskesUuid: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    tanggalPelayanan: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    jadwalDokterUuid: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    practitionerName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    locationName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    kuota: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    noAntrianTerakhir: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    jumlahAntrianAktif: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: () => moment().unix(),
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
    modelName: "ReportAntrian",
    tableName: "report_antrian",
    underscored: true,
    timestamps: false,
    hooks: hookModel,
  }
);

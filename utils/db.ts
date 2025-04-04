import mongoose from 'mongoose';

interface DBType {
    [key: string]: any;
}

type DBConfig = {
    host: string;
    port: number;
    dbName: string;
};

export class Database {
    private db: DBType;

    constructor(config: DBConfig) {
        this.db = {
            host: config.host,
            port: config.port,
            dbName: config.dbName,
        };
    }

    public async connectPostgres() {
        console.log(`Connecting to PostgreSQL at ${this.db.host}:${this.db.port}/${this.db.dbName}`);
    }

    public async connectMongo() {
        const uri = `mongodb://${this.db.host}:${this.db.port}/${this.db.dbName}`;
        try {
            await mongoose.connect(uri, {
                useNewUrlParser: true,
                useUnifiedTopology: true,
            });
            console.log(`Connected to MongoDB at ${uri}`);
        } catch (error) {
            console.error(`Error connecting to MongoDB: ${error}`);
        }
    }
}
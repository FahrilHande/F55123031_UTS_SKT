import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

async function main() {
    const packageDef = protoLoader.loadSync("calculator.proto");
    const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

    const client = new grpcObject.Calculator(
        "localhost:50051",
        grpc.credentials.createInsecure()
    );

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log("=== MENU LUAS BANGUN DATAR ===");
    console.log("1. Persegi");
    console.log("2. Persegi Panjang");
    console.log("3. Segitiga");
    console.log("4. Lingkaran\n");

    const option = await rl.question("Pilih menu (1-4): ");

    switch (option) {
        case "1": {
        const sisi = parseInt(await rl.question("Masukkan sisi: "));
        client.LuasPersegi({ sisi }, (err, res) => {
            if (err) console.error(err);
            else console.log(`Luas Persegi = ${res.hasil}`);
            rl.close();
        });
        break;
        }

        case "2": {
        const panjang = parseInt(await rl.question("Masukkan panjang: "));
        const lebar = parseInt(await rl.question("Masukkan lebar: "));
        client.LuasPersegiPanjang({ panjang, lebar }, (err, res) => {
            if (err) console.error(err);
            else console.log(`Luas Persegi Panjang = ${res.hasil}`);
            rl.close();
        });
        break;
        }

        case "3": {
        const alas = parseInt(await rl.question("Masukkan alas: "));
        const tinggi = parseInt(await rl.question("Masukkan tinggi: "));
        client.LuasSegitiga({ alas, tinggi }, (err, res) => {
            if (err) console.error(err);
            else console.log(`Luas Segitiga = ${res.hasil}`);
            rl.close();
        });
        break;
        }

        case "4": {
        const jariJari = parseInt(await rl.question("Masukkan jari-jari: "));
        client.LuasLingkaran({ jariJari }, (err, res) => {
            if (err) console.error(err);
            else console.log(`Luas Lingkaran = ${res.hasil}`);
            rl.close();
        });
        break;
        }

        default:
        console.log("Pilihan tidak valid.");
        rl.close();
    }
}

main();
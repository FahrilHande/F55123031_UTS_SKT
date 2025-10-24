import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("calculator.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

function luasPersegi(call, callback) {
    const { sisi } = call.request;
    const hasil = sisi * sisi;
    callback(null, { hasil: parseInt(hasil) });
}

function luasPersegiPanjang(call, callback) {
    const { panjang, lebar } = call.request;
    const hasil = panjang * lebar;
    callback(null, { hasil: parseInt(hasil) });
}

function luasSegitiga(call, callback) {
    const { alas, tinggi } = call.request;
    const hasil = 0.5 * alas * tinggi;
    callback(null, { hasil: parseInt(hasil) });
}

function luasLingkaran(call, callback) {
    const { jariJari } = call.request;
    const hasil = Math.PI * jariJari * jariJari;
    callback(null, { hasil: parseInt(hasil) });
}

const server = new grpc.Server();
server.addService(grpcObject.Calculator.service, {
    LuasPersegi: luasPersegi,
    LuasPersegiPanjang: luasPersegiPanjang,
    LuasSegitiga: luasSegitiga,
    LuasLingkaran: luasLingkaran,
});

server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("gRPC Server berjalan di port 50051");
        server.start();
    }
);
use actividadMongo;

db.clientes.drop();

const catalogoProductos = [
    "Laptop",
    "Mouse",
    "Teclado",
    "Monitor",
    "Tablet",
    "Impresora",
    "Audifonos",
    "Smartphone",
    "Webcam",
    "Disco SSD",
    "Microfono",
    "Router",
    "Memoria USB",
    "Power Bank",
    "Smartwatch"
];

const bancos = [
    "BAC",
    "Banco Agricola",
    "Davivienda",
    "Banco Cuscatlan",
    "Scotiabank"
];

let clientes = [];

for (let i = 1; i <= 5000; i++) {

    let direcciones = [];
    let favoritos = [];
    let metodosPago = [];
    let compras = [];
    let historialNavegacion = [];

    // 3 direcciones
    for (let d = 1; d <= 3; d++) {
        direcciones.push({
            calle: "Calle " + d,
            ciudad: "Ciudad " + ((i % 10) + 1),
            pais: "El Salvador"
        });
    }

    // 10 productos favoritos
    for (let f = 0; f < 10; f++) {
        favoritos.push(catalogoProductos[f]);
    }

    // 5 métodos de pago
    for (let p = 0; p < 5; p++) {
        metodosPago.push({
            tipo: p % 2 === 0 ? "Tarjeta Crédito" : "Tarjeta Débito",
            banco: bancos[p],
            terminacion: Math.floor(Math.random() * 9000) + 1000
        });
    }

    // 20 compras
    for (let c = 1; c <= 20; c++) {
        compras.push({
            producto: catalogoProductos[Math.floor(Math.random() * catalogoProductos.length)],
            monto: Math.floor(Math.random() * 1000) + 50,
            fecha: new Date(
                2025,
                Math.floor(Math.random() * 12),
                Math.floor(Math.random() * 28) + 1
            )
        });
    }

    // 30 registros de navegación
    for (let n = 1; n <= 30; n++) {
        historialNavegacion.push({
            pagina: "/producto/" + (Math.floor(Math.random() * 15) + 1),
            fecha: new Date(
                2025,
                Math.floor(Math.random() * 12),
                Math.floor(Math.random() * 28) + 1
            )
        });
    }

    clientes.push({
        nombre: "Cliente_" + i,
        email: "cliente" + i + "@correo.com",
        direcciones: direcciones,
        productosFavoritos: favoritos,
        metodosPago: metodosPago,
        compras: compras,
        historialNavegacion: historialNavegacion
    });
}

// Insertar los 5000 clientes
db.clientes.insertMany(clientes);

print("Se insertaron " + clientes.length + " clientes correctamente.");

db.clientes.find({
    productosFavoritos: "Laptop"
});

db.clientes.find({
    compras: {
        $elemMatch: {
            monto: { $gt: 300 }
        }
    }
});
db.clientes.countDocuments({
    $expr: {
        $gt: [
            { $size: "$compras" },
            10
        ]
    }
});

db.clientes.updateOne(
    { nombre: "Cliente_1" },
    {
        $addToSet: {
            productosFavoritos: "Camara"
        }
    }
);

db.clientes.updateOne(
    { nombre: "Cliente_1" },
    {
        $pull: {
            productosFavoritos: "Mouse"
        }
    }
);
db.clientes.updateOne(
    { nombre: "Cliente_1" },
    {
        $addToSet: {
            productosFavoritos: "Laptop"
        }
    }
);
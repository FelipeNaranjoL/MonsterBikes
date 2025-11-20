// initialData.ts
import type { Product } from "../interfaces";

export const allBikes: Product[] = [
	{
		brand: "Trek",
		colors: [{ color: "#000000", color_name: "Negro" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de montaña ideal para uso recreativo y rutas mixtas.",
						},
					],
				},
			],
		},
		features: ["Cuadro de aluminio", "Transmisión Shimano Deore 1x12", "Frenos de disco hidráulicos"],
		id: "4f53b2ea-2a40-4ec7-a6d0-b7c95888ff",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Trek Marlin 7",
		price: 649990,
		slug: "trek-marlin-7",
		category: "montaña",
		variants: [
			{
				color: "#000000",
				color_name: "Negro",
				id: "a4e814b7-fe26-4e08-8a6f-13a39da43e52",
				price: 649990,
				stock: 10,
				wheelSize: "29",
				frameSize: "M",
			},
		],
	},
	{
		brand: "Giant",
		colors: [{ color: "#FFFFFF", color_name: "Blanco" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de ruta ligera diseñada para entrenamientos y salidas de fondo.",
						},
					],
				},
			],
		},
		features: ["Cuadro de aluminio", "Grupo Shimano 105", "Ruedas 700c"],
		id: "1b3c2de7-3a10-4e9b-b8e7-b5c8a1234563",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Giant Contend 1",
		price: 999990,
		slug: "giant-contend-1",
		category: "ruta",
		variants: [
			{
				color: "#FFFFFF",
				color_name: "Blanco",
				id: "a3f1a5b7-fe26-4e08-8b7e-16a45cd43f11",
				price: 999990,
				stock: 5,
				wheelSize: "700c",
				frameSize: "M/L",
			},
		],
	},
	{
		brand: "Specialized",
		colors: [{ color: "#FF0000", color_name: "Rojo" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de montaña con suspensión delantera para senderos técnicos.",
						},
					],
				},
			],
		},
		features: ["Suspensión delantera 120mm", "Transmisión 1x11", "Frenos de disco hidráulicos"],
		id: "e5a1d2be-5b60-4f3e-b8d1-a3c98c123abd",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Specialized Rockhopper Comp",
		price: 799990,
		slug: "specialized-rockhopper-comp",
		category: "montaña",
		variants: [
			{
				color: "#FF0000",
				color_name: "Rojo",
				id: "b2c3d4f5-fe26-4e08-8e0f-17a58bd43c12",
				price: 799990,
				stock: 15,
				wheelSize: "29",
				frameSize: "L",
			},
		],
	},
	{
		brand: "Scott",
		colors: [{ color: "#0000FF", color_name: "Azul" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta híbrida para ciudad y ciclovías, cómoda y versátil.",
						},
					],
				},
			],
		},
		features: ["Cuadro urbano", "Transmisión 2x9", "Portaequipaje trasero"],
		id: "f8c3b4a9-4d3a-4f6b-a8d1-b3c78c143cde",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Scott Sub Cross",
		price: 559990,
		slug: "scott-sub-cross",
		category: "urbana",
		variants: [
			{
				color: "#0000FF",
				color_name: "Azul",
				id: "c1d2e3f4-fe26-4e08-8f1e-18a69bd45d13",
				price: 559990,
				stock: 8,
				wheelSize: "28",
				frameSize: "M",
			},
		],
	},
	{
		brand: "Cannondale",
		colors: [{ color: "#FFA500", color_name: "Naranja" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Gravel bike versátil para asfalto y caminos de ripio.",
						},
					],
				},
			],
		},
		features: ["Cuadro de aluminio", "Grupo Shimano GRX 2x10", "Neumáticos 700x40c"],
		id: "c1f7e6d8-7c5d-4e8b-a9f0-b3d88b987abc",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Cannondale Topstone",
		price: 1199990,
		slug: "cannondale-topstone",
		category: "gravel",
		variants: [
			{
				color: "#FFA500",
				color_name: "Naranja",
				id: "j8k9l0m1-fe26-4e08-9j8i-25a38gf12k20",
				price: 1199990,
				stock: 10,
				wheelSize: "700c",
				frameSize: "M",
			},
		],
	},
	{
		brand: "Merida",
		colors: [{ color: "#0000FF", color_name: "Azul" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de ruta de entrada para entrenamiento y competencias.",
						},
					],
				},
			],
		},
		features: ["Cuadro de aluminio", "Shimano Claris", "Ruedas 700c"],
		id: "f1d2e3b4-6a4c-4f5e-b9e2-a3b18c111bcd",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Merida Scultura 100",
		price: 849990,
		slug: "merida-scultura-100",
		category: "ruta",
		variants: [
			{
				color: "#0000FF",
				color_name: "Azul",
				id: "k1l2m3n4-fe26-4e08-9a1b-26a49dh12i21",
				price: 849990,
				stock: 10,
				wheelSize: "700c",
				frameSize: "S/M",
			},
		],
	},
	{
		brand: "Cannondale",
		colors: [{ color: "#FFA500", color_name: "Naranja" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Versión accesible de gravel, ideal para iniciarse en rutas mixtas.",
						},
					],
				},
			],
		},
		features: ["Transmisión 2x9", "Neumáticos mixtos", "Frenos de disco mecánicos"],
		id: "c9f7e6d8-7c5d-4e8b-a9f0-b3d88b987abc",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Cannondale Topstone Sora",
		price: 979990,
		slug: "cannondale-topstone-sora",
		category: "gravel",
		variants: [
			{
				color: "#FFA500",
				color_name: "Naranja",
				id: "j8k9l0m1-fe26-4e08-9j8i-25a38gf12k20",
				price: 979990,
				stock: 10,
				wheelSize: "700c",
				frameSize: "M",
			},
		],
	},
	{
		brand: "Scott",
		colors: [{ color: "#800080", color_name: "Púrpura" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta urbana cómoda, pensada para desplazamientos diarios.",
						},
					],
				},
			],
		},
		features: ["Manubrio tipo trekking", "Guardabarros", "Portaequipaje trasero"],
		id: "f8c3b4a9-4d3a-4f6b-a8d1-b3c78c123cde",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Scott Metrix City",
		price: 529990,
		slug: "scott-metrix-city",
		category: "urbana",
		variants: [
			{
				color: "#800080",
				color_name: "Púrpura",
				id: "i1j2k3l4-fe26-4e08-9g5f-27a50gj13m22",
				price: 529990,
				stock: 8,
				wheelSize: "28",
				frameSize: "M",
			},
		],
	},
	{
		brand: "Giant",
		colors: [{ color: "#FFFFFF", color_name: "Blanco" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Modelo de ruta intermedio para ciclistas que entrenan con frecuencia.",
						},
					],
				},
			],
		},
		features: ["Grupo Shimano Tiagra", "Cuadro de aluminio", "Horquilla de carbono"],
		id: "1b3c2de7-3a10-4e9b-b8e7-b5c8a1234560",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Giant Contend AR",
		price: 1149990,
		slug: "giant-contend-ar",
		category: "ruta",
		variants: [
			{
				color: "#FFFFFF",
				color_name: "Blanco",
				id: "a3f1a5b7-fe26-4e08-8b7e-16a45cd43f11",
				price: 1149990,
				stock: 5,
				wheelSize: "700c",
				frameSize: "M/L",
			},
		],
	},
	{
		brand: "Trek",
		colors: [{ color: "#FF0000", color_name: "Rojo" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de montaña con suspensión delantera para uso recreativo exigente.",
						},
					],
				},
			],
		},
		features: ["Cuadro de aluminio", "Transmisión 2x10", "Frenos de disco hidráulicos"],
		id: "f1e2d3b4-7a5c-4f5b-b9e1-a3d18c321bcd",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Trek X-Caliber 8",
		price: 899990,
		slug: "trek-x-caliber-8",
		category: "montaña",
		variants: [
			{
				color: "#FF0000",
				color_name: "Rojo",
				id: "l2m3n4o5-fe26-4e08-9a2b-28a61dh14k23",
				price: 899990,
				stock: 12,
				wheelSize: "29",
				frameSize: "L",
			},
		],
	},
	{
		brand: "Specialized",
		colors: [{ color: "#00FF00", color_name: "Verde" }],
		created_at: new Date().toISOString(),
		description: {
			type: "doc",
			content: [
				{
					type: "paragraph",
					content: [
						{
							type: "text",
							text: "Bicicleta de montaña ligera, apta para XC recreativo.",
						},
					],
				},
			],
		},
		features: ["Transmisión 1x10", "Neumáticos 29x2.3", "Frenos de disco hidráulicos"],
		id: "e5a1d2be-5b60-4f3e-b8d1-a3c98c123abc",
		images: ["https://ui.shadcn.com/placeholder.svg"],
		name: "Specialized Chisel",
		price: 1059990,
		slug: "specialized-chisel",
		category: "montaña",
		variants: [
			{
				color: "#00FF00",
				color_name: "Verde",
				id: "k4l5m6n7-fe26-4e08-9c2d-29a72ef15l24",
				price: 1059990,
				stock: 15,
				wheelSize: "29",
				frameSize: "M",
			},
		],
	},
];

export const recentBikes: Product[] = [
	allBikes[0], // Trek Marlin 7
	allBikes[1], // Giant Contend 1
	allBikes[2], // Rockhopper
	allBikes[3], // Scott Sub Cross
];

export const popularBikes: Product[] = [
	allBikes[4],  // Cannondale Topstone
	allBikes[5],  // Merida Scultura 100
	allBikes[9],  // Trek X-Caliber 8
	allBikes[10], // Specialized Chisel
];

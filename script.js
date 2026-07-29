"use strict";

const categorias = [


            {
                id:"maquillaje",

                nombre:"Maquillaje",

                descripcion:
                    "Productos y accesorios esenciales para crear maquillajes naturales, elegantes o profesionales.",

                productos:[

                    {
                        nombre:"Kit completo de maquillaje",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/44937189-b55a-4fba-9284-97e64dce8abf.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Kit con productos esenciales para realizar un maquillaje completo.",

                        funcion:
                            "Permite preparar, definir y dar color a diferentes zonas del rostro.",

                        precio:35.99
                    },

                    {
                        nombre:"Primer facial",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/73e15b29-ddbd-45d2-897f-f6a6fedbba11.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Prebase ligera diseñada para aplicarse antes de la base.",

                        funcion:
                            "Suaviza la apariencia de la piel y prolonga el maquillaje.",

                        precio:14.50
                    },

                    {
                        nombre:"Spray fijador",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/10189a89-6d7e-4dd5-a679-a50abaa6b1f5.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Bruma ligera para aplicar después de terminar el maquillaje.",

                        funcion:
                            "Ayuda a mantener el maquillaje durante más tiempo.",

                        precio:13.99
                    },

                    {
                        nombre:"Esponja de maquillaje",

                        imagen:
                            "https://img.kwcdn.com/product/1d14c6c111a/56b771af-5e61-4186-887d-95bd0a2a02bb_1200x1200.jpeg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Esponja suave para productos líquidos y cremosos.",

                        funcion:
                            "Distribuye la base de manera uniforme sobre la piel.",

                        precio:6.50
                    },

                    {
                        nombre:"Set de brochas",

                        imagen:
                            "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/41233141dd8591ff7d4399dd1c6bb538.jpg",

                        descripcion:
                            "Colección de brochas para rostro, ojos y labios.",

                        funcion:
                            "Facilita la aplicación precisa de los productos.",

                        precio:24.99
                    },

                    {
                        nombre:"Paleta de maquillaje",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/ec3665cb-9c73-45a5-950e-51b049f8f832.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Paleta con sombras, rubores e iluminadores.",

                        funcion:
                            "Permite realizar diferentes estilos de maquillaje.",

                        precio:29.99
                    },

                    {
                        nombre:"Desmaquillante bifásico",

                        imagen:
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuNmQnZ9lsfT_jtqogVAsl2X3du07Yzf-kxdU4pTcFv9DDeWpcLAhXWrhi&s=10",

                        descripcion:
                            "Producto líquido para retirar maquillaje resistente.",

                        funcion:
                            "Elimina el maquillaje del rostro, labios y ojos.",

                        precio:10.99
                    },

                    {
                        nombre:"Organizador de maquillaje",

                        imagen:
                            "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/70ab13434a6c6689c9d77018f00fbdb1.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Organizador con diferentes espacios para cosméticos.",

                        funcion:
                            "Mantiene los productos ordenados y protegidos.",

                        precio:19.50
                    },

                    {
                        nombre:"Espejo con luz LED",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/1af52483-e065-4bfa-bda2-02e570334ba0.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Espejo de maquillaje con iluminación incorporada.",

                        funcion:
                            "Mejora la visibilidad al aplicar productos cosméticos.",

                        precio:27.99
                    },

                    {
                        nombre:"Cosmetiquera profesional",

                        imagen:
                            "https://m.media-amazon.com/images/I/71lwf3i-AaL._AC_UF1000,1000_QL80_.jpg",

                        descripcion:
                            "Bolso con compartimentos para guardar maquillaje.",

                        funcion:
                            "Permite transportar los cosméticos de forma segura.",

                        precio:22.50
                    }

                ]
            },

           

            {
                id:"piel",

                nombre:"Cuidado de la piel",

                descripcion:
                    "Productos para limpiar, hidratar, proteger y mantener una piel saludable.",

                productos:[

                    {
                        nombre:"Limpiador facial",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/ffe1d745-d265-416b-99fb-2c738c611859.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Gel suave para la limpieza diaria del rostro.",

                        funcion:
                            "Retira suciedad, grasa e impurezas de la piel.",

                        precio:12.99
                    },

                    {
                        nombre:"Agua micelar",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/d1f00be9-0089-491d-a9da-a4a9ec1deb13.jpg",

                        descripcion:
                            "Solución limpiadora para rostro, ojos y labios.",

                        funcion:
                            "Limpia y retira maquillaje sin necesidad de enjuague.",

                        precio:10.50
                    },

                    {
                        nombre:"Crema hidratante",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/7c248486-3aab-4b2c-bf9e-51a07db96a26.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Crema facial ligera y de rápida absorción.",

                        funcion:
                            "Ayuda a mantener la piel suave e hidratada.",

                        precio:17.99
                    },

                    {
                        nombre:"Sérum de vitamina C",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/7d89f2c4-ac6a-4680-870a-ef387faf22e9.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Sérum concentrado para la rutina facial diaria.",

                        funcion:
                            "Ayuda a mejorar la luminosidad de la piel.",

                        precio:23.50
                    },

                    {
                        nombre:"Protector solar facial",

                        imagen:
                            "https://img.kwcdn.com/product/open/78cc62fe79e4490c901caf6d993f1241-goods.jpeg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Protector ligero para utilizar diariamente.",

                        funcion:
                            "Ayuda a proteger la piel de los rayos solares.",

                        precio:19.99
                    },

                    {
                        nombre:"Tónico facial",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/c04fc130-2c1a-484c-bc30-8af85b858f0f.jpg",

                        descripcion:
                            "Tónico refrescante para aplicar después de la limpieza.",

                        funcion:
                            "Prepara la piel antes de aplicar la crema hidratante.",

                        precio:11.99
                    },

                    {
                        nombre:"Mascarilla facial",

                        imagen:
                            "https://img.kwcdn.com/product/open/5f00f27f899c41f3b5128a2c12949e3c-goods.jpeg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Mascarilla hidratante para utilizar semanalmente.",

                        funcion:
                            "Aporta suavidad y una sensación refrescante.",

                        precio:7.50
                    },

                    {
                        nombre:"Exfoliante facial",

                        imagen:
                            "https://loremflickr.com/640/480/skincare,scrub?lock=18",

                        descripcion:
                            "Exfoliante con partículas suaves para el rostro.",

                        funcion:
                            "Ayuda a eliminar células muertas e impurezas.",

                        precio:13.50
                    },

                    {
                        nombre:"Crema para ojos",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/d4c8a8a4-6ffc-4622-91a3-f6a1033f280c.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Crema ligera para el contorno de los ojos.",

                        funcion:
                            "Ayuda a hidratar el área alrededor de los ojos.",

                        precio:18.99
                    },

                    {
                        nombre:"Bálsamo limpiador",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/c1b6400e-b541-4584-9918-689ac599df60.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Bálsamo que se transforma en aceite al aplicarlo.",

                        funcion:
                            "Disuelve maquillaje y residuos del rostro.",

                        precio:16.99
                    }

                ]
            },

            /* CUIDADO DEL CABELLO */

            {
                id:"cabello",

                nombre:"Cuidado del cabello",

                descripcion:
                    "Productos para limpiar, fortalecer, hidratar y dar brillo al cabello.",

                productos:[

                    {
                        nombre:"Champú hidratante",

                        imagen:
                            "https://loremflickr.com/640/480/shampoo,haircare?lock=21",

                        descripcion:
                            "Champú para limpiar suavemente el cabello.",

                        funcion:
                            "Limpia y ayuda a mantener la hidratación capilar.",

                        precio:12.99
                    },

                    {
                        nombre:"Acondicionador nutritivo",

                        imagen:
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTwd7k62Jl-EK0oAQiH4Qk5cHx58pjcbFd24odUTPF2h_0SEyLwBI3fn0&s=10",

                        descripcion:
                            "Acondicionador para cabello seco o maltratado.",

                        funcion:
                            "Suaviza el cabello y facilita el peinado.",

                        precio:13.50
                    },

                    {
                        nombre:"Mascarilla capilar",

                        imagen:
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnjtCiYmVwsozfoNZ_8eWPlpYlM54blHPvkc6I1Kmtl7lnAz_9wsnwFkc&s=10",

                        descripcion:
                            "Tratamiento intensivo para utilizar semanalmente.",

                        funcion:
                            "Nutre y mejora la suavidad del cabello.",

                        precio:18.99
                    },

                    {
                        nombre:"Aceite capilar",

                        imagen:
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI9WsuDoE-hOUvUbZQqeEv-f2N41jXGFFJ0f1I_8UL7FE0V_jNq4-mcViX&s=10",

                        descripcion:
                            "Aceite ligero para aplicar en medios y puntas.",

                        funcion:
                            "Aporta brillo y ayuda a controlar el frizz.",

                        precio:15.99
                    },

                    {
                        nombre:"Protector térmico",

                        imagen:
                            "https://img.kwcdn.com/product/open/ba39d60f753046a9bf870b11e9bd7fb4-goods.jpeg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Spray para aplicar antes de utilizar calor.",

                        funcion:
                            "Protege el cabello del secador y la plancha.",

                        precio:14.50
                    },

                    {
                        nombre:"Crema para peinar",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/541895ba-844a-422d-88af-753f1cea7474.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Crema sin enjuague para diferentes tipos de cabello.",

                        funcion:
                            "Facilita el peinado y controla el volumen.",

                        precio:11.99
                    },

                    {
                        nombre:"Sérum reparador",

                        imagen:
                            "https://img.kwcdn.com/product/89c3f6cef5e96cf308258d503e4ffc601e92106a.temu.000001.jpeg",

                        descripcion:
                            "Sérum concentrado para puntas secas.",

                        funcion:
                            "Mejora la apariencia de las puntas dañadas.",

                        precio:17.50
                    },

                    {
                        nombre:"Tratamiento fortalecedor",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/390e3c2a-f24c-4739-8d8d-50ee5ad961f3.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Tratamiento para aplicar sobre el cuero cabelludo.",

                        funcion:
                            "Ayuda a fortalecer y cuidar el cabello.",

                        precio:25.99
                    },

                    {
                        nombre:"Champú en seco",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/5ac99ace-e15f-4da0-9934-08e37bdffcf8.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Spray para refrescar el cabello sin usar agua.",

                        funcion:
                            "Absorbe el exceso de grasa y aporta frescura.",

                        precio:13.99
                    },

                    {
                        nombre:"Cepillo desenredante",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/ff933f05-1ab1-4201-b46c-2f028127159a.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Cepillo flexible para cabello húmedo o seco.",

                        funcion:
                            "Desenreda el cabello evitando tirones fuertes.",

                        precio:9.99
                    }

                ]
            },

            /* LABIOS */

            {
                id:"labios",

                nombre:"Labios",

                descripcion:
                    "Labiales, delineadores y tratamientos para dar color y cuidar los labios.",

                productos:[

                    {
                        nombre:"Labial mate rojo",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/871705d0-2a75-43bf-817c-e5e3d11f8f4f.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Labial rojo intenso con acabado mate.",

                        funcion:
                            "Da color y definición a los labios.",

                        precio:10.99
                    },

                    {
                        nombre:"Labial líquido nude",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/ab13b012-b5e6-4ca0-bea3-2d409c264f13.jpg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Labial líquido en tono nude y de larga duración.",

                        funcion:
                            "Aporta un color natural y elegante.",

                        precio:11.50
                    },

                    {
                        nombre:"Brillo labial",

                        imagen:
                            "https://img.kwcdn.com/product/open/6ad2b99fea444c1a9ef5d6eea5318ca0-goods.jpeg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Brillo transparente de textura ligera.",

                        funcion:
                            "Aporta luminosidad y apariencia de volumen.",

                        precio:8.99
                    },

                    {
                        nombre:"Bálsamo hidratante",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/f0af1826-d687-4934-978b-f4e39592819a.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Bálsamo suave para el cuidado diario.",

                        funcion:
                            "Ayuda a hidratar y proteger los labios.",

                        precio:6.50
                    },

                    {
                        nombre:"Delineador de labios",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/1c2b4ff9-a243-4ac2-ab27-6b94efbb7cea.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Lápiz cremoso para definir el contorno.",

                        funcion:
                            "Define la forma y mejora la aplicación del labial.",

                        precio:7.99
                    },

                    {
                        nombre:"Tinta para labios",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/1446d82a-c929-4c44-9d81-52dfa3a0b49e.jpg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Tinta ligera con acabado natural.",

                        funcion:
                            "Aporta color duradero sin sensación pesada.",

                        precio:9.99
                    },

                    {
                        nombre:"Labial cremoso rosa",

                        imagen:
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7CdJsiTUUJDZCUfRztDjbkyQOckUGp6lFOxm5w0EyoK3gRbab5US7TvA&s=10",

                        descripcion:
                            "Labial rosa con textura suave y cremosa.",

                        funcion:
                            "Da color mientras mantiene los labios suaves.",

                        precio:10.50
                    },

                    {
                        nombre:"Exfoliante labial",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/f82d0aaa-1a9b-4f67-b4ce-1195e8767032.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Exfoliante suave con partículas finas.",

                        funcion:
                            "Ayuda a retirar la piel seca de los labios.",

                        precio:7.50
                    },

                    {
                        nombre:"Mascarilla para labios",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/ceb71396-8bc4-408b-ba71-3a34fa25f8e2.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Tratamiento hidratante de aplicación nocturna.",

                        funcion:
                            "Ayuda a suavizar y cuidar los labios.",

                        precio:12.99
                    },

                    {
                        nombre:"Set de labiales",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/9af2f8ec-5301-44fc-915c-d27da7059590.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Colección de labiales en diferentes tonos.",

                        funcion:
                            "Permite utilizar colores para distintas ocasiones.",

                        precio:29.99
                    }

                ]
            },

            /* OJOS */

            {
                id:"ojos",

                nombre:"Ojos",

                descripcion:
                    "Productos para resaltar, definir y dar expresión a la mirada.",

                productos:[

                    {
                        nombre:"Paleta de sombras nude",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/176673c7-e062-4227-8848-03763fd54175.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Paleta con tonos neutros, mates y brillantes.",

                        funcion:
                            "Permite crear maquillajes naturales y elegantes.",

                        precio:22.99
                    },

                    {
                        nombre:"Paleta de sombras coloridas",

                        imagen:
                            "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/834ac6f2a2a1aa0406eb4dfe21f53e3f.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Paleta con colores intensos y variados.",

                        funcion:
                            "Permite realizar maquillajes creativos.",

                        precio:25.50
                    },

                    {
                        nombre:"Delineador líquido negro",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/89420bf1-ad2f-484b-9907-905f772baf0d.jpg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Delineador de punta fina y color negro intenso.",

                        funcion:
                            "Define el contorno superior de los ojos.",

                        precio:9.99
                    },

                    {
                        nombre:"Lápiz delineador",

                        imagen:
                            "https://img.kwcdn.com/product/open/0718e550ed6f4714ba5a49395b17a0d4-goods.jpeg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Lápiz suave y fácil de difuminar.",

                        funcion:
                            "Define los ojos y permite crear efectos ahumados.",

                        precio:7.99
                    },

                    {
                        nombre:"Máscara de pestañas",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/2e96e055-c6bf-4c8b-816b-a556b61bcbbb.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Máscara negra de larga duración.",

                        funcion:
                            "Da volumen y longitud a las pestañas.",

                        precio:13.99
                    },

                    {
                        nombre:"Máscara resistente al agua",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/b74a2f18-7409-4b05-9cfa-bb37079a90f4.jpg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Máscara diseñada para resistir la humedad.",

                        funcion:
                            "Mantiene las pestañas definidas por más tiempo.",

                        precio:14.99
                    },

                    {
                        nombre:"Gel para cejas",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/2b9b340a-e1b4-4e06-8b4e-8e0da5df93b1.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webphttps://img.kwcdn.com/product/fancy/2b9b340a-e1b4-4e06-8b4e-8e0da5df93b1.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Gel transparente para fijar las cejas.",

                        funcion:
                            "Mantiene las cejas peinadas y definidas.",

                        precio:9.50
                    },

                    {
                        nombre:"Lápiz para cejas",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/6e4763ef-e196-4111-9e29-af91c635cadd.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Lápiz preciso para rellenar las cejas.",

                        funcion:
                            "Define la forma y cubre pequeños espacios.",

                        precio:8.99
                    },

                    {
                        nombre:"Pestañas postizas",

                        imagen:
                            "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/5583e6242cc55e4a64950a0314300857.jpg",

                        descripcion:
                            "Pestañas reutilizables de apariencia natural.",

                        funcion:
                            "Aumenta visualmente el volumen de las pestañas.",

                        precio:10.99
                    },

                    {
                        nombre:"Corrector para ojeras",

                        imagen:
                            "https://img.kwcdn.com/local-goods-image/2079f65d25/b9397f14-1c58-49f3-872c-34da7ce62a0e_1000x1000.jpeg.format.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Corrector líquido para el área de los ojos.",

                        funcion:
                            "Ayuda a cubrir ojeras y aportar luminosidad.",

                        precio:12.50
                    }

                ]
            },

            /* ROSTRO */

            {
                id:"rostro",

                nombre:"Rostro",

                descripcion:
                    "Bases, polvos, correctores y productos para obtener un acabado uniforme.",

                productos:[

                    {
                        nombre:"Base líquida",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/20bc4716-e8b7-421a-969b-7e7cd6dfb0c9.jpg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Base ligera con acabado natural.",

                        funcion:
                            "Unifica el tono y ayuda a cubrir imperfecciones.",

                        precio:18.99
                    },

                    {
                        nombre:"Base de alta cobertura",

                        imagen:
                            "https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/03e1245b3a5a6cd37dc4b5709b6f6a82.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Base cremosa de larga duración.",

                        funcion:
                            "Ofrece una mayor cobertura y acabado uniforme.",

                        precio:21.99
                    },

                    {
                        nombre:"Corrector líquido",

                        imagen:
                            "https://img.kwcdn.com/product/open/694d9c412b514ca8820b73752a8900c3-goods.jpeg?imageView2/2/w/500/q/60/format/webp",

                        descripcion:
                            "Corrector ligero para diferentes áreas del rostro.",

                        funcion:
                            "Cubre manchas, ojeras y pequeñas imperfecciones.",

                        precio:12.99
                    },

                    {
                        nombre:"Polvo compacto",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/8b08219c-539f-440a-b67f-0a9a8914c2aa.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Polvo fino con acabado suave.",

                        funcion:
                            "Sella la base y ayuda a controlar el brillo.",

                        precio:15.50
                    },

                    {
                        nombre:"Polvo traslúcido",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/2fea0416-2921-49d9-84c0-d22984d4027e.jpg",

                        descripcion:
                            "Polvo ligero y sin color intenso.",

                        funcion:
                            "Fija el maquillaje sin cambiar el tono de la base.",

                        precio:16.99
                    },

                    {
                        nombre:"Rubor rosado",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/dc24cdf3-a751-4a3c-bb55-6d21c0422361.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Rubor compacto de tono rosado.",

                        funcion:
                            "Aporta color y frescura a las mejillas.",

                        precio:12.50
                    },

                    {
                        nombre:"Iluminador facial",

                        imagen:
                            "https://f.fcdn.app/imgs/2504fd/www.todoaca-mejoresprecios.com.uy/toacuy/4587/original/catalogo/M1461_m1461_4/1500-1500/febble-iluminador-glow-febble-iluminador-glow.jpg",

                        descripcion:
                            "Iluminador con partículas brillantes.",

                        funcion:
                            "Resalta las zonas altas del rostro.",

                        precio:14.99
                    },

                    {
                        nombre:"Contorno facial",

                        imagen:
                            "https://glossecuador.com/wp-content/uploads/2020/11/18340.jpg",

                        descripcion:
                            "Producto en polvo para definir el rostro.",

                        funcion:
                            "Crea profundidad y ayuda a resaltar las facciones.",

                        precio:15.99
                    },

                    {
                        nombre:"Bronceador",

                        imagen:
                            "https://img.kwcdn.com/product/fancy/6aaa470c-8552-4e1e-8a09-86e58bce4f80.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp",

                        descripcion:
                            "Polvo cálido de acabado natural.",

                        funcion:
                            "Aporta un efecto bronceado y saludable.",

                        precio:14.50
                    },

                    {
                        nombre:"Paleta para rostro",

                        imagen:
                            "https://cloudinary.images-iherb.com/image/upload/f_auto,q_auto:eco/images/pfi/pfi11978/y/15.jpg",

                        descripcion:
                            "Paleta con rubor, iluminador y contorno.",

                        funcion:
                            "Da color, definición y luminosidad al rostro.",

                        precio:26.99
                    }

                ]
            }

        ];

        const contenedor =
            document.getElementById("contenedor-productos");

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        let categoriaActual = "todas";

        /* CREAR PRODUCTOS */

        function mostrarCatalogo(){

            contenedor.innerHTML = "";

            categorias.forEach(function(categoria){

                const seccion = document.createElement("section");

                seccion.className = "categoria-seccion";

                seccion.id = categoria.id;

                seccion.dataset.categoria = categoria.id;

                seccion.innerHTML = `

                    <div class="categoria-titulo">

                        <span>R&amp;A Beauty</span>

                        <h2>${categoria.nombre}</h2>

                        <p>${categoria.descripcion}</p>

                    </div>

                    <div class="lista-productos"></div>

                `;

                const lista =
                    seccion.querySelector(".lista-productos");

                categoria.productos.forEach(function(producto){

                    const tarjeta = document.createElement("article");

                    tarjeta.className = "producto";

                    tarjeta.dataset.nombre =
                        producto.nombre.toLowerCase();

                    tarjeta.dataset.categoria =
                        categoria.id;

                    tarjeta.innerHTML = `

                        <div class="imagen-producto">

                            <img
                                src="${producto.imagen}"
                                alt="${producto.nombre}"
                                loading="lazy">

                        </div>

                        <div class="producto-informacion">

                            <span class="etiqueta">
                                ${categoria.nombre}
                            </span>

                            <h3>${producto.nombre}</h3>

                            <p class="descripcion">
                                ${producto.descripcion}
                            </p>

                            <div class="funcion">

                                <h4>¿Cuál es su función?</h4>

                                <p>${producto.funcion}</p>

                            </div>

                            <p class="precio">
                                $${producto.precio.toFixed(2)}
                            </p>

                            <button
                                type="button"
                                class="agregar">

                                🛒 Agregar al carrito

                            </button>

                        </div>

                    `;

                    const boton =
                        tarjeta.querySelector(".agregar");

                    boton.addEventListener("click", function(){

                        agregarCarrito(producto.nombre, producto.precio, producto.imagen);

                    });

                    lista.appendChild(tarjeta);

                });

                contenedor.appendChild(seccion);

            });

        }

        /* CARRITO DE COMPRAS */

        function guardarCarrito(){
            localStorage.setItem("carrito", JSON.stringify(carrito));
        }

        function agregarCarrito(nombre, precio, imagen){
            const existente = carrito.find(function(producto){
                return producto.nombre === nombre;
            });

            if(existente){
                existente.cantidad++;
            }else{
                carrito.push({
                    nombre:nombre,
                    precio:Number(precio),
                    imagen:imagen,
                    cantidad:1
                });
            }

            guardarCarrito();
            actualizarCarrito();
            cerrarCarrito();
            mostrarMensaje(nombre + " fue agregado al carrito.");
        }

        function actualizarCarrito(){
            const lista = document.getElementById("listaCarrito");
            let cantidadTotal = 0;
            let total = 0;

            lista.innerHTML = "";

            if(carrito.length === 0){
                lista.innerHTML = `
                    <div class="carrito-vacio">
                        <span>🛍️</span>
                        <p>No tienes productos seleccionados.</p>
                    </div>
                `;
            }else{
                carrito.forEach(function(producto, indice){
                    const precio = Number(producto.precio);
                    const cantidad = Number(producto.cantidad) || 1;
                    const subtotal = precio * cantidad;

                    cantidadTotal += cantidad;
                    total += subtotal;

                    lista.innerHTML += `
                        <article class="item-carrito">
                            <img src="${producto.imagen}" alt="${producto.nombre}">

                            <div>
                                <h3>${producto.nombre}</h3>
                                <p>Precio: $${precio.toFixed(2)}</p>

                                <div class="controles-cantidad">
                                    <button type="button" onclick="disminuirCantidad(${indice})">−</button>
                                    <span>${cantidad}</span>
                                    <button type="button" onclick="aumentarCantidad(${indice})">+</button>
                                </div>

                                <p class="subtotal-carrito">Subtotal: $${subtotal.toFixed(2)}</p>

                                <button type="button" class="eliminar-item" onclick="eliminarProducto(${indice})">
                                    🗑 Eliminar
                                </button>
                            </div>
                        </article>
                    `;
                });
            }

            document.getElementById("contadorCarrito").textContent = cantidadTotal;
            document.getElementById("cantidadCarrito").textContent = cantidadTotal;
            document.getElementById("totalCarrito").textContent = "$" + total.toFixed(2);
        }

        function aumentarCantidad(indice){
            carrito[indice].cantidad++;
            guardarCarrito();
            actualizarCarrito();
        }

        function disminuirCantidad(indice){
            if(carrito[indice].cantidad > 1){
                carrito[indice].cantidad--;
            }else{
                carrito.splice(indice, 1);
            }

            guardarCarrito();
            actualizarCarrito();
        }

        function eliminarProducto(indice){
            const nombre = carrito[indice].nombre;
            carrito.splice(indice, 1);
            guardarCarrito();
            actualizarCarrito();
            mostrarMensaje(nombre + " fue eliminado del carrito.");
        }

        function vaciarCarrito(){
            if(carrito.length === 0){
                mostrarMensaje("El carrito ya está vacío.");
                return;
            }

            if(confirm("¿Seguro que deseas vaciar el carrito?")){
                carrito = [];
                guardarCarrito();
                actualizarCarrito();
                mostrarMensaje("El carrito fue vaciado.");
            }
        }

        function abrirCarrito(){
            document.getElementById("carritoLateral").classList.add("mostrar");
            document.getElementById("fondoCarrito").classList.add("mostrar");
        }

        function cerrarCarrito(){
            document.getElementById("carritoLateral").classList.remove("mostrar");
            document.getElementById("fondoCarrito").classList.remove("mostrar");
        }

        function irFactura(){
            if(carrito.length === 0){
                mostrarMensaje("Debes agregar al menos un producto.");
                return;
            }

            window.location.href = "factura.html";
        }

        /* MENSAJE EMERGENTE */

        function mostrarMensaje(texto){

            const mensaje =
                document.getElementById("mensaje");

            mensaje.textContent = texto;

            mensaje.classList.add("mostrar");

            setTimeout(function(){

                mensaje.classList.remove("mostrar");

            }, 2500);

        }

        /* FILTRAR POR CATEGORÍA */

        function filtrarCategoria(categoria, boton){

            categoriaActual = categoria;

            const botones =
                document.querySelectorAll(".filtros button");

            botones.forEach(function(elemento){

                elemento.classList.remove("seleccionado");

            });

            boton.classList.add("seleccionado");

            const secciones =
                document.querySelectorAll(".categoria-seccion");

            secciones.forEach(function(seccion){

                if(
                    categoria === "todas" ||
                    seccion.dataset.categoria === categoria
                ){

                    seccion.style.display = "block";

                }else{

                    seccion.style.display = "none";

                }

            });

            buscarProductos();

        }

        /* BUSCAR PRODUCTOS */

        function buscarProductos(){

            const texto =
                document.getElementById("buscador")
                .value
                .toLowerCase()
                .trim();

            const secciones =
                document.querySelectorAll(".categoria-seccion");

            secciones.forEach(function(seccion){

                if(
                    categoriaActual !== "todas" &&
                    seccion.dataset.categoria !== categoriaActual
                ){

                    seccion.style.display = "none";

                    return;

                }

                seccion.style.display = "block";

                const productos =
                    seccion.querySelectorAll(".producto");

                let productosVisibles = 0;

                productos.forEach(function(producto){

                    const nombre =
                        producto.dataset.nombre;

                    if(nombre.includes(texto)){

                        producto.style.display = "flex";

                        productosVisibles++;

                    }else{

                        producto.style.display = "none";

                    }

                });

                if(productosVisibles === 0){

                    seccion.style.display = "none";

                }

            });

        }

        mostrarCatalogo();
        actualizarCarrito();

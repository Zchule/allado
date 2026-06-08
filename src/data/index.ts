/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Seller } from '../types';

// Mock Sellers
export const sellerCarlos: Seller = {
  id: 'carlos_m',
  name: 'Carlos M.',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAsgepsSzt2pifVpu5wvsRuS7ay9NM3cw38DWJqAlNbZqTHk62MIGY9XvfpLQO2Gn10rt0Zqxq7NivMMr-Yvmuz-RhJNfR5c7ErYrg1x7wwLIicOf5dKUOj_Zz3P4UZc7WNVGZ5_0KQ7nKRWQEV8ScRYjButH7Vs93rVsWYw_1jfA6UuaX2-6JbBa0bjUkwm97Fv5rWwS77e8oPa87q9_Ocn1r2mHVcoHrxPb9fBa7e_KvJ4bgTG4vgtkr16yqOYbe_8IQoWjvpQ0',
  verified: true,
  rating: 4.9,
  levelGold: true
};

export const sellerAna: Seller = {
  id: 'ana_g',
  name: 'Ana G.',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKhCBkAi-TOBL1pc0RPc1KUJ0SbN5uuVPq3mQMwFRXH3Zh1YHYJQNBg_DlnSj0O9jMomtCbyIjH_RB1kSvtRBQMAcoyXXeKZjWfaT33-jea37xJTW9AdupcwFsehzAnsDE7ChtmvfMialJspVCZiXebEFQDwfpnnkzJWjwG6e64d3RjG5H2ftwvnvCdUz7RaX5TT8xxf2jGM3sAC0u55YRdlFFokXT2ZP3EV2q_R2w5Z3wSlfD30uWH6s7gd17Sh8goPQP5OCyVYk',
  verified: true,
  rating: 4.8,
  levelGold: false
};

export const sellerJuan: Seller = {
  id: 'juan_p',
  name: 'Juan Pérez',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS39YKCy0bjrxGAV3doKmTQ4hbbPh1hBbgv9OmYtEPwsMqxEUuHYfosAQQd1u4Obu5m-b-BqaVI1tBkETsm4VdK8b0ZFVxVILwLhPwuvJOwknDbhkalzfMCr8PPAFmT7VjS640FtlMOHVEomWuPwPy-7ZnWhN2oTLTkfulq2q0ZzrG9K0-SPv-hZapMHNksJsXcbkFBYhWJjg49PRE88CVexb9nbHNKg9srYiiWQSew8zeOWrmNDuNZz2c87LH5IUW3FWtC0XBXCI',
  verified: true,
  rating: 5.0,
  levelGold: true
};

// Initial Mock Products
export const initialProducts: Product[] = [
  {
    id: 'prod_camara',
    title: 'Cámara Analógica Vintage',
    price: 85,
    currency: 'Bs.',
    description: 'Hermosa cámara analógica en perfecto estado de funcionamiento. Lente limpio, obturador mecánico impecable. Ideal para amantes de la fotografía química tradicional. Incluye estuche de cuero de época.',
    category: 'Tech',
    condition: 'como nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5k2AMB2BVChZyGAgz4Fl3_Sv_TaKZ1BOjcG_6jFsmtAoj4LVLkEvzO-PNra9wTzem4294kWpl3LzgFEOB2Y32KAcnf0EX_WGKlskFVlXC9ZIIDMqTT8ZOeICpoJDLN8sPAJhTd6nBBavNfwh2MNDVo8JntFeXDe0_aVrljVBpxMzJEYJChA8JvtJ5vVw_S0WUJyivq9ASD06JC2zeiJgy-aiI3oBKCiNBhFezvQcmHbgMzqYUmegvgSjHFBkuod4r8KXd-19hEf4',
    distance: 'A 800m de ti',
    distanceWalk: '12 min caminando',
    seller: sellerAna,
    latOffset: 50,
    lngOffset: -30,
    mapPosition: { top: '50%', left: '60%' },
    likes: 14,
    highlighted: true
  },
  {
    id: 'prod_bici_montana',
    title: 'Bicicleta de montaña casi nueva',
    price: 12500,
    currency: 'Bs.',
    description: 'Vendo bicicleta de montaña rodada 29, marca Trek. Comprada hace 6 meses y usada muy poco. Tiene frenos de disco hidráulicos y suspensión delantera bloqueable.\n\nIdeal para los senderos del bosque cercano. La vendo por mudanza. Precio ligeramente negociable si pasas por ella hoy mismo.',
    category: 'Bicis',
    condition: 'como nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUW3TUOXvKfCBhnEW-LJ9RAs3tXsfuztwzs6OzRPTYwsczRBomKIdRuxpc7hrio-gsDgY-cSRiurAsa85ehqkSbqKdUdtLp0PhIi9LyG_7qa5eautgUCdoVRiPN0o6kC-eInkByHcHeUrgzdFVISWs0MsA1akq9f7UBrmq1IOhGUZfCbjcfcBmJGA-6BHanq9ISsODTuuakC3dg7GTIiNQ9sgWCHIK_G9XRaYc5KygE8jxCYp55awtuueP5E8nMHp1fxynfmoKwNk',
    distance: 'A solo 150 metros de ti',
    distanceWalk: '2 min caminando',
    seller: sellerCarlos,
    latOffset: 65,
    lngOffset: -40,
    mapPosition: { top: '65%', left: '40%' },
    likes: 42,
    highlighted: true
  },
  {
    id: 'prod_bici_vintage',
    title: 'Bicicleta Vintage Restaurada',
    price: 120000,
    currency: 'Bs.',
    description: 'Bicicleta clásica de paseo, restaurada a mano de forma artesanal. Pintura celeste pastel al horno, canasta de mimbre tejida auténtica, sillín y mangos de cuero marrón cosidos a mano. Lista para rodar y disfrutar de tu barrio.',
    category: 'Bicis',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIMcf-n0KSqmqzKpMG8hVHD319KwogapxddCdccRJncS93TfFwxaLezPZDHuw1z5Rh-GcOaJ4Q9OiVlY4sNnlIYYGNvD_Gq1xgM3SD1Q0atJKu1QXXkAW9MQSyl_uXfcWRulmSVn7LFgzInoWHr6nGCBprnheSJckAN6v6C98qDS5oqURxCs_6-ceKVsVymWY3Vx50A-l-xo7eHZtO5h4thSwaFIJFYZVmh0jpMJshcUbngwmQ0FiXsafx91rJrVFoiLrTzHqMjrU',
    distance: 'A 600m de ti',
    distanceWalk: '3 min caminando',
    seller: sellerCarlos,
    latOffset: 35,
    lngOffset: 25,
    mapPosition: { top: '42%', left: '55%' },
    likes: 29
  },
  {
    id: 'prod_headphones',
    title: 'Audífonos Sony XM4',
    price: 2100,
    currency: 'Bs.',
    description: 'Los mejores auriculares inalámbricos de Sony con cancelación activa de ruido híbrida impecable. Almohadillas cómodas, gran sonido ambiental y autonomía de hasta 30 horas.',
    category: 'Tech',
    condition: 'nuevo',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60',
    distance: 'A 300m de ti',
    distanceWalk: '3 min caminando',
    seller: sellerAna,
    latOffset: 28,
    lngOffset: 20,
    mapPosition: { top: '30%', left: '75%' },
    likes: 48
  },
  {
    id: 'prod_silla_oficina',
    title: 'Silla Ergonómica Pro',
    price: 60000,
    currency: 'Bs.',
    description: 'Silla de oficina totalmente ergonómica de alto rendimiento. Soporte lumbar adaptativo, reposabrazos 3D regulables, respaldo de malla transpirable antitranspirante y mecanismo asincrónico multibloqueo. Ideal para teletrabajo duradero.',
    category: 'Hogar',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuThP1JvN6yf51pE-diX_GqmFgjnKAKY4JKH4TIQXoyfuifRCYwnUL0HLEjbMNDiAtLgJyPjjgm3zXFdlNVDby9OUFtyerJ1ZHfP5k79thp81ypAaygntvIqf6kl8s85qQGrZttRJ2HTVcuu4gZnSFMJ3JBtLDqCyq7HfpPLmYNphASHAnJE5PYxsmea1vjjY4SQgpHntaFcAdSruA9BbUwkQX43ROWehGm0pfKTj57DXOSkreeC71UbO7taLdBzJUsRMXXKyykiAs',
    distance: 'A 2.5km de ti',
    distanceCar: '8 min en auto',
    seller: sellerJuan,
    latOffset: 60,
    lngOffset: 30,
    mapPosition: { top: '72%', left: '30%' },
    likes: 19
  },
  {
    id: 'prod_macbook',
    title: 'MacBook Pro M1 2020 13 pulgadas',
    price: 650000,
    currency: 'Bs.',
    description: 'MacBook Pro con procesador Apple Silicon M1, 8GB de memoria RAM unificada y 256GB SSD ultrarrápido de almacenamiento. Batería conservada al 95% de salud original, desgaste estético nulo. Incluye cargador USB-C Apple original.',
    category: 'Tech',
    condition: 'bueno',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDI2DEVy-LSPC7hADbjPl5RSHVcikYfuAdxZbeJbPTCqd0oQo--iRlRSELv8GvxhKTvhr_nGrtn6phLL0eZ4bmmyf-QsDmVOkhWIwuaiTbVOQWuYaKCm0A1pwHhLl5RYx66KlbHZvBKq3Dxwks9pIyNfLcLNXy9-XBAgkQ-wIzpZQUmRo6nhuTyREtyph29f0SwiXVU7bwCbFLTXm5Iv31Doe0YBClqLjfqLzJ_VXL3K38ll0An7aLZI-ijDePNW5u5_FIygr-trDk',
    distance: 'A 500m de ti',
    distanceWalk: '1 min caminando',
    seller: sellerJuan,
    latOffset: 30,
    lngOffset: -10,
    mapPosition: { top: '35%', left: '25%' },
    likes: 31
  },
  {
    id: 'prod_silla_retro',
    title: 'Silla de madera vintage',
    price: 45,
    currency: 'Bs.',
    description: 'Silla de madera antigua de roble, restaurada y tratada minuciosamente. Conserva la pátina histórica original y un maravilloso veteado natural. Perfecta como acento decorativo en tu rincón del hogar favorito.',
    category: 'Hogar',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAttztAVTXFBQrSydlh543SaJaS8SpvuLliFKmeLc9tqxklkB5r5LYIJRO74Wt7JAOrcvK0uhz-6-3Z3uY3se2-OFm1_eVVQEzSVkE26IGAGfcfhU7xaqThqYK5jTQgidgd-xs3powMOJP6GbUmAIAqyBq3LrxKY9fqI4W7YBWHFI5Lka6XYvpJ316thtOJwdRYKq_DQqzanW980b1yI3Z4Z2f5Fs1EWiZu1Lin75S5AyE1c41VrLJSzdcAmNyUucpfsNhiGP7NnUY',
    distance: 'A 150m de ti',
    distanceWalk: '1 min caminando',
    seller: sellerAna,
    latOffset: 20,
    lngOffset: -15,
    mapPosition: { top: '38%', left: '45%' },
    likes: 15
  },
  {
    id: 'prod_jarron',
    title: 'Reloj Minimalista',
    price: 450,
    currency: 'Bs.',
    description: 'Reloj de pulsera minimalista con correa de cuero auténtica y esfera blanca limpia. Resistente a salpicaduras y de diseño ideal para cualquier ocasión.',
    category: 'Moda',
    condition: 'como nuevo',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60',
    distance: 'A 800m de ti',
    distanceWalk: '8 min caminando',
    seller: sellerAna,
    latOffset: 45,
    lngOffset: 10,
    mapPosition: { top: '55%', left: '85%' },
    likes: 22
  },
  {
    id: 'prod_bici_urbana',
    title: 'Bicicleta Urbana (Fixie) Ligera',
    price: 120,
    currency: 'Bs.',
    description: 'Bicicleta tipo fixie ideal para traslados diarios ágiles. Cuadro de aleación de aluminio ultraliviano, maza flip-flop con opción de piñón libre o fijo. Frenos caliper de excelente respuesta rápida, muy poco uso.',
    category: 'Bicis',
    condition: 'como nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_1qAvUWNLB0f3vJgCSXGgrZSxuw4vZjmYExRjS8M8ZE1VX1j2S9jXZdV57t4H8OSijPgtqDqkjzC87r9edGyoN6TbkHaj0Y_r7H3ePvrpCV7l3fw_iuJX9BxF3WQenJLVi0H95Nir-32NIDAbAf_A09FGQdVSFCelFuDZCB45oyLaSjSC4Mg7n5l_PjKzsMc9sHsCeKXF-p_9THYl2lBtWKJdTJw9Vyf5hOiFv_uEqlPDH1Q5Gmbe7tMXGiSOjkFf3yNqoba3IbI',
    distance: 'A 300m de ti',
    distanceWalk: '5 min caminando',
    seller: sellerCarlos,
    latOffset: 55,
    lngOffset: -20,
    mapPosition: { top: '28%', left: '75%' },
    likes: 18,
    highlighted: true
  },
  {
    id: 'prod_libros_diseno',
    title: 'Luz de Velador Nórdica',
    price: 320,
    currency: 'Bs.',
    description: 'Hermosa lámpara de velador con base de madera natural de roble y pantalla de tela de lino. Luz cálida y acogedora perfecta para dormitorios u oficinas.',
    category: 'Hogar',
    condition: 'nuevo',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=60',
    distance: 'A 1.2km de ti',
    distanceWalk: '12 min caminando',
    seller: sellerAna,
    latOffset: 33,
    lngOffset: 15,
    mapPosition: { top: '68%', left: '58%' },
    likes: 6
  },
  
  // Extra items that are pre-selected in "Saved" or serve as unique items
  {
    id: 'prod_cafe_grano',
    title: 'Café de Especialidad "El Grano"',
    price: 4.50,
    currency: 'Bs.',
    description: 'Café de especialidad de origen seleccionado de altura, tostado artesanal local de forma semanal. Disfruta un aroma, dulzor y cuerpo de nivel barista en la mañana. Presentación embolsada con válvula.',
    category: 'Comida',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4b73ZMn8sPsS9s9jcARPz9VS-lTLYVk6czDsxuBP14MJ03wFdk0q63i4_L0RlUmbTO2JNrUUMuCcMXggoQR1AMXJQnSUX3JArOrB56ZrSTLEm7MLZDzGCJcv_Pkpycs0ybdNuXefRmD2owR_R7axMRl0WCY6TI6-rd_UYZeTbl0-dARZVWYBxnwhKmT2xpMb6-lmmuz9-d1KaMGntafADhD3JieTkaVS30feVijx6jDaYHkopsjh1bXbmtROoVt-JKillV_cDk9A',
    distance: 'A 200m de ti',
    distanceWalk: '1 min caminando',
    seller: sellerAna,
    mapPosition: { top: '32%', left: '50%' },
    likes: 54
  },
  {
    id: 'prod_pan_madre',
    title: 'Pan de Masa Madre Orgánico',
    price: 6.00,
    currency: 'Bs.',
    description: 'Pan artesano fermentado naturalmente por 24 horas a temperatura controlada, con harinas ecológicas molidas en piedra. Corteza increíblemente crujiente y miga esponjosa y húmeda genial.',
    category: 'Comida',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhGIZmBk_sYHUO-EUnN6v9iZibsCbULf2_MAyLirc-kY86uSK0gv5CtQVXsBSkMKMETQC-kZAnjfAVHA4KWzEjHM38j9FwBbjzrTwuIWWKp56pFG1CJdwqmQhfYGu1vdLCpVi4g_4bBlxrfBb6ZXUdFw7y6yqomE2oOkxerhY0-oZA4n8hjZclNW64mQ7ecY6I_lGPX3WaH_siYrJk6730daSJM4xFOUFzTkFUKacbHHZaQ8f3Q9jgkFWHKBYd5Nrj5snJWS4qxqk',
    distance: 'A 450m de ti',
    distanceWalk: '3 min caminando',
    seller: sellerJuan,
    mapPosition: { top: '40%', left: '68%' },
    likes: 72
  },
  {
    id: 'prod_canasta_verduras',
    title: 'Canasta de Verduras Locales',
    price: 15.00,
    currency: 'Bs.',
    description: 'Canasta semanal surtida directa de huerteros locales agroecológicos de cercanía. Contiene tomates orgánicos, cebollas tiernas, apios, zanahorias de suelo, lechugas moradas frescas y aromáticas.',
    category: 'Comida',
    condition: 'nuevo',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxp3aRuHpc4-d2x6bNrRRZs3SRgDuTK-zvO_wNWJnnwpub-dgmkPAY4ZII3AGewg0vSoGBX48e5mShTVaDTAPgTL1jK22SFi14ZcFP3Hk2hANF2jrv3qZTvVrhkal4_MHeC9h9Cbk1KwCM3hcDDZLrRnxv3zowj2ex684Qi5pAGpoJMjD9WzD70Zdohimb7P9QN818c0keN1hCKtrDWl09kl1rVCdyLrWXAZ8Qxd_8H-39XvcWamGqKo4FCJhglwJ-6uFEyj49rlA',
    distance: 'A 800m de ti',
    distanceWalk: '6 min caminando',
    seller: sellerCarlos,
    mapPosition: { top: '58%', left: '72%' },
    likes: 89
  }
];

// Spanish Contextual Automated Chat Responses for Carlos M.
export const getCarlosResponse = (userPrompt: string): string => {
  const normalized = userPrompt.toLowerCase();
  if (normalized.includes('disponible') || normalized.includes('vendes') || normalized.includes('vender') || normalized.includes('bici') || normalized.includes('bicicleta')) {
    return '¡Hola vecino! Sí, claro, todavía la tengo disponible. Está prácticamente nueva porque casi no tuve tiempo de usarla. La compré motivado, pero por temas de mudanza tengo que dejar ir varias cosas.';
  }
  if (normalized.includes('precio') || normalized.includes('descuento') || normalized.includes('negociable') || normalized.includes('menos') || normalized.includes('barato')) {
    return 'Como explico en la publicación, el precio está un poco negociable si de verdad te interesa y pasas por ella hoy o mañana temprano. ¡Quiero desocupar espacio pronto para preparar las maletas!';
  }
  if (normalized.includes('donde') || normalized.includes('ubicacion') || normalized.includes('direccion') || normalized.includes('verla') || normalized.includes('quadras') || normalized.includes('cuadras')) {
    return 'Estoy muy cerca del parque del barrio Equipetrol, a solo un par de cuadras del café "El Grano". Si quieres, podemos coordinar para encontrarnos en la entrada del parque y te la muestro sin compromiso.';
  }
  if (normalized.includes('llamar') || normalized.includes('telefono') || normalized.includes('celular') || normalized.includes('numero') || normalized.includes('contacto')) {
    return 'Claro, me puedes llamar al +591 765 43210 o coordinamos por aquí la hora que te venga bien. Estaré en el barrio toda la tarde.';
  }
  return '¡Perfecto vecino! Avísame qué hora te viene bien para encontrarnos cerca de la plaza o si tienes alguna otra pregunta sobre el estado de la bici o los accesorios. ¡Un saludo!';
};

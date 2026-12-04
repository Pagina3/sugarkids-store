export interface ChileRegion {
  name: string;
  communes: string[];
}

export const CHILE_REGIONS: ChileRegion[] = [
  {
    name: "Región de Arica y Parinacota",
    communes: ["Arica", "Camarones", "Putre", "General Lagos"],
  },
  {
    name: "Región de Tarapacá",
    communes: ["Iquique", "Alto Hospicio", "Pozo Almonte", "Camiña", "Colchane", "Huara", "Pica"],
  },
  {
    name: "Región de Antofagasta",
    communes: ["Antofagasta", "Mejillones", "Sierra Gorda", "Taltal", "Calama", "Ollagüe", "San Pedro de Atacama", "Tocopilla", "María Elena"],
  },
  {
    name: "Región de Atacama",
    communes: ["Copiapó", "Caldera", "Tierra Amarilla", "Chañaral", "Diego de Almagro", "Vallenar", "Alto del Carmen", "Freirina", "Huasco"],
  },
  {
    name: "Región de Coquimbo",
    communes: ["La Serena", "Coquimbo", "Andacollo", "La Higuera", "Paiguano", "Vicuña", "Illapel", "Canela", "Los Vilos", "Salamanca", "Ovalle", "Combarbalá", "Monte Patria", "Punitaqui", "Río Hurtado"],
  },
  {
    name: "Región de Valparaíso",
    communes: ["Valparaíso", "Viña del Mar", "Concón", "Quilpué", "Villa Alemana", "Casablanca", "Quillota", "La Calera", "La Cruz", "Limache", "Olmué", "San Antonio", "Cartagena", "El Quisco", "El Tabo", "Algarrobo", "San Felipe", "Los Andes", "La Ligua", "Papudo", "Zapallar"],
  },
  {
    name: "Región Metropolitana de Santiago",
    communes: [
      "Santiago", "Providencia", "Las Condes", "Vitacura", "Lo Barnechea", "Ñuñoa", "La Reina",
      "Macul", "Peñalolén", "La Florida", "Puente Alto", "Maipú", "Pudahuel", "Estación Central",
      "Cerrillos", "Cerro Navia", "Conchalí", "El Bosque", "Huechuraba", "Independencia",
      "La Cisterna", "La Granja", "La Pintana", "Lo Espejo", "Lo Prado", "Pedro Aguirre Cerda",
      "Quilicura", "Quinta Normal", "Recoleta", "Renca", "San Joaquín", "San Miguel", "San Ramón",
      "San Bernardo", "Buin", "Paine", "Colina", "Lampa", "Tiltil", "Melipilla", "Talagante", "Peñaflor", "Padre Hurtado"
    ],
  },
  {
    name: "Región del Libertador General Bernardo O'Higgins",
    communes: ["Rancagua", "Machalí", "Graneros", "Codegua", "Requínoa", "Rengo", "San Vicente", "San Fernando", "Santa Cruz", "Chimbarongo", "Pichilemu"],
  },
  {
    name: "Región del Maule",
    communes: ["Talca", "Constitución", "Maule", "San Clemente", "Curicó", "Molina", "Romeral", "Teno", "Linares", "Parral", "San Javier", "Cauquenes"],
  },
  {
    name: "Región de Ñuble",
    communes: ["Chillán", "Chillán Viejo", "Bulnes", "Quillón", "San Carlos", "Coihueco", "Yungay"],
  },
  {
    name: "Región del Biobío",
    communes: ["Concepción", "Talcahuano", "Hualpén", "San Pedro de la Paz", "Chiguayante", "Coronel", "Lota", "Tomé", "Penco", "Los Ángeles", "Nacimiento", "Mulchén", "Arauco", "Cañete", "Lebu"],
  },
  {
    name: "Región de La Araucanía",
    communes: ["Temuco", "Padre Las Casas", "Villarrica", "Pucón", "Lautaro", "Nueva Imperial", "Angol", "Victoria", "Traiguén", "Curacautín"],
  },
  {
    name: "Región de Los Ríos",
    communes: ["Valdivia", "Corral", "Lanco", "Los Lagos", "Máfil", "Mariquina", "Paillaco", "Panguipulli", "La Unión", "Río Bueno"],
  },
  {
    name: "Región de Los Lagos",
    communes: ["Puerto Montt", "Puerto Varas", "Llanquihue", "Frutillar", "Osorno", "Purranque", "Río Negro", "Castro", "Ancud", "Quellón"],
  },
  {
    name: "Región de Aysén del General Carlos Ibáñez del Campo",
    communes: ["Coyhaique", "Aysén", "Cisnes", "Chile Chico", "Cochrane"],
  },
  {
    name: "Región de Magallanes y de la Antártica Chilena",
    communes: ["Punta Arenas", "Puerto Natales", "Porvenir", "Cabo de Hornos"],
  },
];

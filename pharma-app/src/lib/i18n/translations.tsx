export type Language = "en" | "es"

export type TranslationKey =
  // Navigation
  | "home"
  | "vision_mission"
  | "product_catalog"
  | "contact"
  | "sign_in"
  | "request_quote"

  // Home page
  | "welcome"
  | "welcome_subtitle"
  | "view_products"
  | "learn_about_us"
  | "featured_brands"
  | "featured_brands_subtitle"
  | "quality_care"
  | "quality_care_desc"
  | "innovation"
  | "innovation_desc"
  | "trust"
  | "trust_desc"

  // Catalog
  | "product_catalog_title"
  | "product_catalog_subtitle"
  | "search_products"
  | "category"
  | "all_categories"
  | "brand"
  | "all_brands"
  | "sort_by"
  | "view_details"

  // Contact
  | "contact_us"
  | "contact_subtitle"
  | "get_in_touch"
  | "contact_form_desc"
  | "first_name"
  | "last_name"
  | "email"
  | "phone"
  | "message"
  | "send_message"
  | "chat_whatsapp"
  | "contact_info"
  | "our_location"
  | "business_hours"

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    // Navigation
    home: "Home",
    vision_mission: "Vision & Mission",
    product_catalog: "Product Catalog",
    contact: "Contact",
    sign_in: "Sign In",
    request_quote: "Request Quote",

    // Home page
    welcome: "Welcome to PharmaCross",
    welcome_subtitle: "Your trusted partner in pharmaceutical solutions. Quality products for better health.",
    view_products: "View Our Products",
    learn_about_us: "Learn About Us",
    featured_brands: "Our Featured Brands",
    featured_brands_subtitle:
      "Trusted by healthcare professionals worldwide, we partner with leading pharmaceutical brands to deliver quality products.",
    quality_care: "Quality Care",
    quality_care_desc: "We prioritize the health and wellbeing of patients with high-quality pharmaceutical products.",
    innovation: "Innovation",
    innovation_desc: "Continuously researching and developing new solutions to meet healthcare challenges.",
    trust: "Trust",
    trust_desc:
      "Building lasting relationships with healthcare providers and patients through reliability and integrity.",

    // Catalog
    product_catalog_title: "Product Catalog",
    product_catalog_subtitle: "Browse our comprehensive range of pharmaceutical products",
    search_products: "Search products...",
    category: "Category",
    all_categories: "All Categories",
    brand: "Brand",
    all_brands: "All Brands",
    sort_by: "Sort by",
    view_details: "View Details",

    // Contact
    contact_us: "Contact Us",
    contact_subtitle: "We're here to help. Reach out to our team for any inquiries or support.",
    get_in_touch: "Get in Touch",
    contact_form_desc: "Fill out the form below and our team will get back to you as soon as possible.",
    first_name: "First Name",
    last_name: "Last Name",
    email: "Email",
    phone: "Phone Number",
    message: "Message",
    send_message: "Send Message",
    chat_whatsapp: "Chat with us on WhatsApp",
    contact_info: "Contact Information",
    our_location: "Our Location",
    business_hours: "Business Hours",
  },
  es: {
    // Navegación
    home: "Inicio",
    vision_mission: "Visión y Misión",
    product_catalog: "Catálogo de Productos",
    contact: "Contacto",
    sign_in: "Iniciar Sesión",
    request_quote: "Solicitar Cotización",

    // Página de inicio
    welcome: "Bienvenido a PharmaCross",
    welcome_subtitle: "Su socio de confianza en soluciones farmacéuticas. Productos de calidad para una mejor salud.",
    view_products: "Ver Nuestros Productos",
    learn_about_us: "Conozca Más Sobre Nosotros",
    featured_brands: "Nuestras Marcas Destacadas",
    featured_brands_subtitle:
      "Confiado por profesionales de la salud en todo el mundo, nos asociamos con marcas farmacéuticas líderes para ofrecer productos de calidad.",
    quality_care: "Atención de Calidad",
    quality_care_desc:
      "Priorizamos la salud y el bienestar de los pacientes con productos farmacéuticos de alta calidad.",
    innovation: "Innovación",
    innovation_desc:
      "Investigando y desarrollando continuamente nuevas soluciones para enfrentar los desafíos de la salud.",
    trust: "Confianza",
    trust_desc:
      "Construyendo relaciones duraderas con proveedores de atención médica y pacientes a través de la confiabilidad e integridad.",

    // Catálogo
    product_catalog_title: "Catálogo de Productos",
    product_catalog_subtitle: "Explore nuestra amplia gama de productos farmacéuticos",
    search_products: "Buscar productos...",
    category: "Categoría",
    all_categories: "Todas las Categorías",
    brand: "Marca",
    all_brands: "Todas las Marcas",
    sort_by: "Ordenar por",
    view_details: "Ver Detalles",

    // Contacto
    contact_us: "Contáctenos",
    contact_subtitle: "Estamos aquí para ayudar. Comuníquese con nuestro equipo para cualquier consulta o soporte.",
    get_in_touch: "Póngase en Contacto",
    contact_form_desc:
      "Complete el formulario a continuación y nuestro equipo se pondrá en contacto con usted lo antes posible.",
    first_name: "Nombre",
    last_name: "Apellido",
    email: "Correo Electrónico",
    phone: "Número de Teléfono",
    message: "Mensaje",
    send_message: "Enviar Mensaje",
    chat_whatsapp: "Chatea con nosotros en WhatsApp",
    contact_info: "Información de Contacto",
    our_location: "Nuestra Ubicación",
    business_hours: "Horario de Atención",
  },
}
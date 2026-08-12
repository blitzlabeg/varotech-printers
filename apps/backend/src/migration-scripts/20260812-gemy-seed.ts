import { MedusaContainer } from "@medusajs/framework";
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
} from "@medusajs/framework/utils";
import {
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createStockLocationsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createDefaultsWorkflow,
  updateStoresWorkflow,
  linkProductsToSalesChannelWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from "@medusajs/medusa/core-flows";
import { CreateProductCategoryDTO } from "@medusajs/types";

// GEMY TECH catalog: 13 categories + 21 copier/printer products in EGP
const CATEGORIES: { name: string; handle: string }[] = [
  { name: "ماكينات تصوير مستندات ابيض واسود", handle: "bw-copiers" },
  { name: "ماكينات تصوير مستندات الوان", handle: "color-copiers" },
  { name: "ماكينات طباعة ديجيتال الوان", handle: "color-digital" },
  { name: "ماكينات طباعة ديجيتال - ابيض و اسود", handle: "bw-digital" },
  { name: "ماكينات لوحات هندسية ابيض واسود", handle: "bw-plotters" },
  { name: "ماكينات لوحات هندسية الوان", handle: "color-plotters" },
  { name: "ماكينات طباعة تصويرية", handle: "reprographic" },
  { name: "ماكينات طباعة الاشعة الطبية", handle: "medical" },
  { name: "طابعات إنكجيت (بأحبار سائلة)", handle: "inkjet" },
  { name: "ماكينات ما بعد الطباعة", handle: "post-print" },
  { name: "بلوتر اوت دور Outdoor Plotter", handle: "outdoor-plotters" },
  { name: "IT Solutions - Computer - Laptop", handle: "it-solutions" },
  { name: "أجهزة كهربائية - تكييفات", handle: "appliances" },
];

const PRODUCTS: {
  title: string;
  handle: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  condition: string;
  sku: string;
}[] = [
  { title: "Xerox WorkCentre 5745", handle: "xerox-workcentre-5745", description: "ماكينة تصوير مستندات ابيض واسود استعمال الخارج عالية الكفاءة للشركات والمكاتب.", category: "bw-copiers", price: 20000, condition: "استيراد استعمال الخارج", sku: "XEROX-5745" },
  { title: "Xerox WorkCentre 5875", handle: "xerox-workcentre-5875", description: "ماكينة تصوير مستندات ابيض واسود استعمال الخارج بإنتاجية عالية وجودة ممتازة.", category: "bw-copiers", price: 32000, condition: "استيراد استعمال الخارج", sku: "XEROX-5875" },
  { title: "Ricoh Pro C5100", handle: "ricoh-pro-c5100", description: "ماكينة طباعة ديجيتال الوان استيراد استعمال الخارج بجودة طباعة احترافية.", category: "color-digital", price: 60000, condition: "استيراد استعمال الخارج", sku: "RICOH-C5100" },
  { title: "Ricoh Pro C7100", handle: "ricoh-pro-c7100", description: "ماكينة طباعة ديجيتال ألوان استيراد - 5 لون لإنتاجية عالية في الطباعة الاحترافية.", category: "color-digital", price: 275000, condition: "استيراد استعمال الخارج", sku: "RICOH-C7100" },
  { title: "Xerox WorkCentre 7830", handle: "xerox-workcentre-7830", description: "ماكينة تصوير مستندات الوان استيراد استعمال الخارج بأداء متميز.", category: "color-copiers", price: 16500, oldPrice: 18250, condition: "استيراد استعمال الخارج", sku: "XEROX-7830" },
  { title: "Xerox 700 Color Press", handle: "xerox-700-color-press", description: "ماكينة طباعة ديجيتال ألوان استيراد بإنتاجية وجودة طباعة فائقة.", category: "color-digital", price: 115000, oldPrice: 125000, condition: "استيراد استعمال الخارج", sku: "XEROX-700" },
  { title: "Xerox Color 550", handle: "xerox-color-550", description: "ماكينة طباعة الاشعة الطبية استيراد استعمال الخارج بدقة عالية.", category: "medical", price: 85000, oldPrice: 95000, condition: "استيراد استعمال الخارج", sku: "XEROX-550" },
  { title: "Oce TDS 400", handle: "oce-tds-400", description: "ماكينة لوحات هندسية ابيض و اسود استيراد استعمال الخارج للطباعة الهندسية الدقيقة.", category: "bw-plotters", price: 145000, condition: "استيراد استعمال الخارج", sku: "OCE-TDS400" },
  { title: "HP Designjet T790", handle: "hp-designjet-t790", description: "ماكينة لوحات هندسية الوان استيراد استعمال الخارج بجودة ألوان ممتازة.", category: "color-plotters", price: 100000, condition: "استيراد استعمال الخارج", sku: "HP-T790" },
  { title: "Ricoh HQ7000", handle: "ricoh-hq7000", description: "ماكينة طباعة تصويرية استعمال الخارج لإنتاجية عالية في الطباعة التصويرية.", category: "reprographic", price: 85000, condition: "استيراد استعمال الخارج", sku: "RICOH-HQ7000" },
  { title: "Xerox 3345", handle: "xerox-3345", description: "طابعة متعددة الوظائف استيراد للطباعة والتصوير والمسح الضوئي.", category: "bw-copiers", price: 9500, condition: "استيراد استعمال الخارج", sku: "XEROX-3345" },
  { title: "Xerox VersaLink B7025", handle: "xerox-versalink-b7025", description: "ماكينة تصوير مستندات ابيض واسود حديثة بإمكانيات متعددة.", category: "bw-copiers", price: 19500, condition: "جديد", sku: "XEROX-B7025" },
  { title: "Xerox Altalink B8145", handle: "xerox-altalink-b8145", description: "ماكينة تصوير مستندات أبيض وأسود جديدة بأحدث التقنيات.", category: "bw-copiers", price: 325000, condition: "جديد", sku: "XEROX-B8145" },
  { title: "Ricoh M 2700", handle: "ricoh-m-2700", description: "ماكينة تصوير مستندات ابيض واسود جديدة بجودة وكفاءة عالية.", category: "bw-copiers", price: 95000, condition: "جديد", sku: "RICOH-M2700" },
  { title: "Canon iR 1133", handle: "canon-ir-1133", description: "ماكينة تصوير مستندات ابيض واسود جديدة للمكاتب الصغيرة والمتوسطة.", category: "bw-copiers", price: 30250, condition: "جديد", sku: "CANON-1133" },
  { title: "Canon iR 2530", handle: "canon-ir-2530", description: "ماكينة تصوير مستندات ابيض واسود جديدة بإنتاجية عالية.", category: "bw-copiers", price: 124025, condition: "جديد", sku: "CANON-2530" },
  { title: "Xerox Versant 4100", handle: "xerox-versant-4100", description: "ماكينة طباعة ديجيتال ألوان جديدة من الطراز الأول للطباعة الاحترافية.", category: "color-digital", price: 4490000, condition: "جديد", sku: "XEROX-V4100" },
  { title: "Ricoh MP W6700", handle: "ricoh-mp-w6700", description: "ماكينة لوحات هندسية ابيض و اسود جديدة للطباعة الهندسية عالية الدقة.", category: "bw-plotters", price: 2500000, condition: "جديد", sku: "RICOH-W6700" },
  { title: "Ricoh MP 2014", handle: "ricoh-mp-2014", description: "ماكينة تصوير مستندات ابيض واسود جديدة اقتصادية وعملية.", category: "bw-copiers", price: 70000, condition: "جديد", sku: "RICOH-2014" },
  { title: "Konica Minolta AccurioPress C3080", handle: "konica-minolta-accuriopress-c3080", description: "ماكينة طباعة ديجيتال الوان جديدة بإنتاجية وجودة طباعة احترافية.", category: "color-digital", price: 998250, condition: "جديد", sku: "KONICA-C3080" },
  { title: "Ricoh IM C3000", handle: "ricoh-im-c3000", description: "ماكينة تصوير مستندات الوان جديدة بجودة ألوان فائقة.", category: "color-copiers", price: 357500, condition: "جديد", sku: "RICOH-C3000" },
];

export default async function migration_20260812_gemy_seed({
  container,
}: {
  container: MedusaContainer;
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const storeModuleService = container.resolve(ModuleRegistrationName.STORE);
  const salesChannelModuleService = container.resolve(ModuleRegistrationName.SALES_CHANNEL);
  const fulfillmentModuleService = container.resolve(ModuleRegistrationName.FULFILLMENT);

  // Ensure defaults exist (store, sales channel, etc.)
  const { data: existingStores } = await query.graph({ entity: "store", fields: ["id"] });
  if (existingStores.length === 0) {
    await createDefaultsWorkflow(container).run();
  }

  const [store] = await storeModuleService.listStores();
  let defaultSalesChannel = await salesChannelModuleService.listSalesChannels({
    name: "Default Sales Channel",
  });

  // ===== 1. Set EGP as the default (and only) currency =====
  logger.info("Setting EGP as default currency...");
  await updateStoresWorkflow(container).run({
    input: {
      selector: { id: store.id },
      update: {
        supported_currencies: [{ currency_code: "egp", is_default: true }],
        default_sales_channel_id: defaultSalesChannel[0].id,
      },
    },
  });

  // ===== 2. Create Egypt region with EGP =====
  const { data: existingRegions } = await query.graph({
    entity: "region",
    fields: ["id", "name"],
  });
  const hasEgypt = existingRegions.some((r: any) => r.name === "Egypt" || r.name === "مصر");
  if (!hasEgypt) {
    logger.info("Creating Egypt region (EGP)...");
    await createRegionsWorkflow(container).run({
      input: {
        regions: [
          {
            name: "Egypt",
            currency_code: "egp",
            countries: ["eg"],
            payment_providers: ["pp_system_default"],
            automatic_taxes: false,
            is_tax_inclusive: false,
          },
        ],
      },
    });
  } else {
    logger.info("Egypt region already exists.");
  }

  // ===== 3. Stock location =====
  const { data: existingStockLocations } = await query.graph({
    entity: "stock_location",
    fields: ["id", "name"],
  });
  let stockLocation;
  if (!existingStockLocations.length) {
    logger.info("Creating stock location...");
    const { result: stockLocationResult } = await createStockLocationsWorkflow(container).run({
      input: {
        locations: [
          {
            name: "Main Warehouse",
            address: { city: "Cairo", country_code: "EG", address_1: "Cairo, Egypt" },
          },
        ],
      },
    });
    stockLocation = stockLocationResult[0];
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_provider_id: "manual_manual" },
    });
    await linkSalesChannelsToStockLocationWorkflow(container).run({
      input: { id: stockLocation.id, add: [defaultSalesChannel[0].id] },
    });
  } else {
    stockLocation = existingStockLocations[0];
  }

  // ===== 4. Shipping profile + option (EGP) =====
  const shippingProfiles = await fulfillmentModuleService.listShippingProfiles({ type: "default" });
  let shippingProfile;
  if (!shippingProfiles.length) {
    const { result } = await createShippingProfilesWorkflow(container).run({
      input: { data: [{ name: "Default Shipping Profile", type: "default" }] },
    });
    shippingProfile = result[0];
  } else {
    shippingProfile = shippingProfiles[0];
  }

  const fulfillmentSets = await fulfillmentModuleService.listFulfillmentSets();
  let fulfillmentSet;
  if (!fulfillmentSets.length) {
    fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
      name: "Main Warehouse Delivery",
      type: "shipping",
      service_zones: [
        {
          name: "Egypt",
          geo_zones: [{ country_code: "eg", type: "country" as const }],
        },
      ],
    });
    await link.create({
      [Modules.STOCK_LOCATION]: { stock_location_id: stockLocation.id },
      [Modules.FULFILLMENT]: { fulfillment_set_id: fulfillmentSet.id },
    });
  } else {
    fulfillmentSet = fulfillmentSets[0];
  }

  const { data: existingShippingOptions } = await query.graph({
    entity: "shipping_option",
    fields: ["id"],
  });
  if (!existingShippingOptions.length) {
    logger.info("Creating shipping option (EGP)...");
    await createShippingOptionsWorkflow(container).run({
      input: [
        {
          name: "Standard Shipping",
          price_type: "flat",
          provider_id: "manual_manual",
          service_zone_id: fulfillmentSet.service_zones[0].id,
          shipping_profile_id: shippingProfile.id,
          type: { label: "Standard", description: "Ships within Egypt", code: "standard-eg" },
          prices: [{ currency_code: "egp", amount: 0 }],
          rules: [
            { attribute: "enabled_in_store", value: "true", operator: "eq" },
            { attribute: "is_return", value: "false", operator: "eq" },
          ],
        },
      ],
    });
  }

  // ===== 5. Create 13 categories (idempotent) =====
  const { data: existingCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle"],
  });
  const existingHandles = existingCategories.map((c: any) => c.handle);
  const categoriesToCreate: CreateProductCategoryDTO[] = CATEGORIES.filter(
    (c) => !existingHandles.includes(c.handle)
  ).map((c) => ({ name: c.name, handle: c.handle, is_active: true, is_internal: false }));

  if (categoriesToCreate.length > 0) {
    logger.info(`Creating ${categoriesToCreate.length} categories...`);
    await createProductCategoriesWorkflow(container).run({
      input: { product_categories: categoriesToCreate },
    });
  }

  const { data: allCategories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle"],
  });
  const categoryMap: Record<string, string> = {};
  allCategories.forEach((c: any) => { categoryMap[c.handle] = c.id; });

  // ===== 6. Create 21 products (idempotent) =====
  const { data: existingProducts } = await query.graph({
    entity: "product",
    fields: ["id", "handle"],
  });
  const existingProductHandles = existingProducts.map((p: any) => p.handle);

  const productsToCreate = PRODUCTS.filter(
    (p) => !existingProductHandles.includes(p.handle)
  ).map((p) => ({
    title: p.title,
    handle: p.handle,
    description: `${p.description}\n\nالحالة: ${p.condition}`,
    status: "published" as const,
    is_giftcard: false,
    discountable: true,
    category_ids: categoryMap[p.category] ? [categoryMap[p.category]] : [],
    thumbnail: `https://placehold.co/600x600/e2e8f0/1e40af?text=${encodeURIComponent(p.title)}`,
    images: [{ url: `https://placehold.co/600x600/e2e8f0/1e40af?text=${encodeURIComponent(p.title)}` }],
    variants: [
      {
        title: "Default",
        sku: p.sku,
        manage_inventory: false,
        prices: [{ currency_code: "egp", amount: p.price }],
      },
    ],
  }));

  if (productsToCreate.length > 0) {
    logger.info(`Creating ${productsToCreate.length} products...`);
    const { result: createdProducts } = await createProductsWorkflow(container).run({
      input: { products: productsToCreate },
    });

    await linkProductsToSalesChannelWorkflow(container).run({
      input: { id: defaultSalesChannel[0].id, add: createdProducts.map((p) => p.id) },
    });
    logger.info(`Created ${createdProducts.length} products.`);
  } else {
    logger.info("Products already exist, skipping.");
  }

  logger.info("GEMY TECH seed completed.");
}

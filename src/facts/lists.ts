/**
 * The fixed choices of business facts version 1 (contract: cleanersV2 docs
 * `docs/BUSINESS_FACTS.md`). `site.config.ts` stores a row's `id`; the editor
 * shows its `label`; the template writes `schemaType` into the business markup.
 *
 * Plain literals only, as in site.config.ts: the tagger's bindings and the
 * portal's form read these exports directly. No spreads, computed values,
 * template strings or `as` casts inside them. An id, once published, is never
 * renamed or reused.
 */

/** `siteConfig.businessType`. `''` = none chosen: the markup says `LocalBusiness`. */
export const businessTypes: readonly { id: string; label: string; schemaType: string }[] = [
  { id: 'roofing', label: 'Roofing', schemaType: 'RoofingContractor' },
  { id: 'plumbing', label: 'Plumbing', schemaType: 'Plumber' },
  { id: 'electrical', label: 'Electrical', schemaType: 'Electrician' },
  { id: 'hvac', label: 'Heating and air conditioning', schemaType: 'HVACBusiness' },
  { id: 'painting', label: 'Painting', schemaType: 'HousePainter' },
  { id: 'locksmith', label: 'Locksmith', schemaType: 'Locksmith' },
  { id: 'moving', label: 'Moving', schemaType: 'MovingCompany' },
  { id: 'general-contractor', label: 'General contractor', schemaType: 'GeneralContractor' },
  { id: 'cleaning', label: 'Cleaning service', schemaType: 'HomeAndConstructionBusiness' },
  { id: 'home-services', label: 'Home services', schemaType: 'HomeAndConstructionBusiness' },
  { id: 'auto-repair', label: 'Auto repair', schemaType: 'AutoRepair' },
  { id: 'auto-body', label: 'Auto body shop', schemaType: 'AutoBodyShop' },
  { id: 'hair-salon', label: 'Hair salon', schemaType: 'HairSalon' },
  { id: 'beauty-salon', label: 'Beauty salon', schemaType: 'BeautySalon' },
  { id: 'day-spa', label: 'Day spa', schemaType: 'DaySpa' },
  { id: 'gym', label: 'Gym', schemaType: 'ExerciseGym' },
  { id: 'sports-school', label: 'Sports and martial arts', schemaType: 'SportsActivityLocation' },
  { id: 'restaurant', label: 'Restaurant', schemaType: 'Restaurant' },
  { id: 'cafe', label: 'Café', schemaType: 'CafeOrCoffeeShop' },
  { id: 'store', label: 'Store', schemaType: 'Store' },
  { id: 'pet-store', label: 'Pet store', schemaType: 'PetStore' },
  { id: 'real-estate', label: 'Real estate agent', schemaType: 'RealEstateAgent' },
  { id: 'notary', label: 'Notary', schemaType: 'Notary' },
  { id: 'financial', label: 'Financial service', schemaType: 'FinancialService' },
  { id: 'professional', label: 'Professional service', schemaType: 'ProfessionalService' },
];

/** `siteConfig.serviceArea.places[].kind`. */
export const placeKinds: readonly { id: string; label: string; schemaType: string }[] = [
  { id: 'city', label: 'City or town', schemaType: 'City' },
  { id: 'county', label: 'County', schemaType: 'AdministrativeArea' },
  { id: 'state', label: 'State', schemaType: 'State' },
  { id: 'region', label: 'Region', schemaType: 'AdministrativeArea' },
  { id: 'zip', label: 'ZIP code', schemaType: 'Place' },
];

import type { Schema, Struct } from '@strapi/strapi';

export interface ElectronicsItem extends Struct.ComponentSchema {
  collectionName: 'components_electronics_items';
  info: {
    description: 'An individual electronic device for recycling';
    displayName: 'Electronics Item';
  };
  attributes: {
    age: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    brand: Schema.Attribute.String;
    condition: Schema.Attribute.Enumeration<
      ['Used - Good', 'Used - Poor', 'Broken / For Parts']
    > &
      Schema.Attribute.Required;
    quantity: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<1>;
    taxReceiptEligible: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    type: Schema.Attribute.Enumeration<
      [
        'Smartphone',
        'Tablet',
        'Laptop',
        'Desktop Computer',
        'Monitor',
        'Printer',
        'TV (LED/LCD)',
        'Game Console',
      ]
    > &
      Schema.Attribute.Required;
  };
}

export interface ImpactData extends Struct.ComponentSchema {
  collectionName: 'components_impact_data';
  info: {
    description: 'Environmental impact metrics';
    displayName: 'Impact Data';
  };
  attributes: {
    co2SavedKg: Schema.Attribute.Decimal & Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    preciousMetalsGrams: Schema.Attribute.Decimal & Schema.Attribute.Required;
    toxicWastePreventedKg: Schema.Attribute.Decimal & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'electronics.item': ElectronicsItem;
      'impact.data': ImpactData;
    }
  }
}

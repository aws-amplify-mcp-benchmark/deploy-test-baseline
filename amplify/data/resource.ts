import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  Trip: a
    .model({
      title: a.string().required(),
      description: a.string(),
      entries: a.hasMany("Entry", "tripId"),
    })
    .authorization((allow) => [allow.owner()]),

  Entry: a
    .model({
      title: a.string().required(),
      content: a.string().required(),
      tripId: a.id().required(),
      trip: a.belongsTo("Trip", "tripId"),
    })
    .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
  },
});

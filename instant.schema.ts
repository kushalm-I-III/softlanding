import { i } from "@instantdb/react";

const _schema = i.schema({
  entities: {
    $users: i.entity({
      email: i.string().unique().indexed().optional(),
    }),
    profiles: i.entity({
      university: i.string(),
      displayName: i.string().optional(),
    }),
    guides: i.entity({
      title: i.string(),
      body: i.string(),
      category: i.string().indexed(),
      university: i.string().indexed(),
      createdAt: i.number().indexed(),
    }),
    events: i.entity({
      title: i.string(),
      description: i.string(),
      hostUniversity: i.string().indexed(),
      eventDate: i.number().indexed(),
      category: i.string().indexed(),
      createdAt: i.number().indexed(),
    }),
    reactions: i.entity({
      type: i.string().indexed(),
      text: i.string().optional(),
      createdAt: i.number().indexed(),
    }),
  },
  links: {
    profileUser: {
      forward: { on: "profiles", has: "one", label: "$user" },
      reverse: { on: "$users", has: "one", label: "profile" },
    },
    guideAuthor: {
      forward: { on: "guides", has: "one", label: "author" },
      reverse: { on: "profiles", has: "many", label: "authoredGuides" },
    },
    eventAuthor: {
      forward: { on: "events", has: "one", label: "author" },
      reverse: { on: "profiles", has: "many", label: "authoredEvents" },
    },
    reactionProfile: {
      forward: { on: "reactions", has: "one", label: "profile" },
      reverse: { on: "profiles", has: "many", label: "reactions" },
    },
    reactionGuide: {
      forward: { on: "reactions", has: "one", label: "guide" },
      reverse: { on: "guides", has: "many", label: "reactions" },
    },
    reactionEvent: {
      forward: { on: "reactions", has: "one", label: "event" },
      reverse: { on: "events", has: "many", label: "reactions" },
    },
  },
  rooms: {},
});

type _AppSchema = typeof _schema;
interface AppSchema extends _AppSchema {}
const schema: AppSchema = _schema;

export type { AppSchema };
export default schema;

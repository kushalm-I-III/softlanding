const rules = {
  profiles: {
    allow: {
      view: "true",
      create: "auth.id != null",
      update: "auth.id == data.ref('$user.id')",
      delete: "auth.id == data.ref('$user.id')",
    },
  },
  guides: {
    allow: {
      view: "true",
      create: "auth.id != null",
      update: "auth.id == data.ref('author.$user.id')",
      delete: "auth.id == data.ref('author.$user.id')",
    },
  },
  events: {
    allow: {
      view: "true",
      create: "auth.id != null",
      update: "auth.id == data.ref('author.$user.id')",
      delete: "auth.id == data.ref('author.$user.id')",
    },
  },
  reactions: {
    allow: {
      view: "true",
      create: "auth.id != null",
      update: "auth.id == data.ref('profile.$user.id')",
      delete: "auth.id == data.ref('profile.$user.id')",
    },
  },
  attrs: {
    allow: {
      create: "false",
    },
  },
};

export default rules;

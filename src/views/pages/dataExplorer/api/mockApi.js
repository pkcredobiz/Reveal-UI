const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const mockApi = {
  getDatabases: async () => {
    await delay(400);

    return ["customer_management", "product_management"];
  },

  getTables: async (db) => {
    await delay(500);

    const tables = {
      customer_management: [
        "customers",
        "users",
        "products",
      ],

      product_management: [
        "products",
        "customers",
        "users",
      ],
    };

    return tables[db] || [];
  },

  getSchema: async (db, table) => {
    await delay(600);

    const schemas = {
      customers: [
        {
          column: "id",
          type: "integer",
          nullable: false,
          key: "PK",
          default: "nextval(...)",
        },
        {
          column: "user_id",
          type: "integer",
          nullable: false,
          key: "FK",
          default: null,
        },
        {
          column: "customer_name",
          type: "varchar(255)",
          nullable: false,
          key: null,
          default: null,
        },
        {
          column: "email",
          type: "varchar(255)",
          nullable: false,
          key: "UQ",
          default: null,
        },
        {
          column: "status",
          type: "varchar(32)",
          nullable: false,
          key: null,
          default: "'active'",
        },
        {
          column: "created_at",
          type: "timestamptz",
          nullable: false,
          key: null,
          default: "now()",
        },
      ],

      users: [
        {
          column: "id",
          type: "integer",
          nullable: false,
          key: "PK",
          default: "nextval(...)",
        },
        {
          column: "name",
          type: "varchar(255)",
          nullable: false,
          key: null,
          default: null,
        },
        {
          column: "email",
          type: "varchar(255)",
          nullable: false,
          key: "UQ",
          default: null,
        },
        {
          column: "role",
          type: "varchar(50)",
          nullable: true,
          key: null,
          default: "'user'",
        },
        {
          column: "created_at",
          type: "timestamptz",
          nullable: false,
          key: null,
          default: "now()",
        },
      ],

      products: [
        {
          column: "id",
          type: "integer",
          nullable: false,
          key: "PK",
          default: "nextval(...)",
        },
        {
          column: "product_name",
          type: "varchar(255)",
          nullable: false,
          key: null,
          default: null,
        },
        {
          column: "price",
          type: "numeric(10,2)",
          nullable: false,
          key: null,
          default: "0",
        },
        {
          column: "stock",
          type: "integer",
          nullable: false,
          key: null,
          default: "0",
        },
        {
          column: "status",
          type: "varchar(32)",
          nullable: false,
          key: null,
          default: "'active'",
        },
        {
          column: "created_at",
          type: "timestamptz",
          nullable: false,
          key: null,
          default: "now()",
        },
      ],
    };

    return (
      schemas[table] || [
        {
          column: "id",
          type: "integer",
          nullable: false,
          key: "PK",
          default: "nextval(...)",
        },
        {
          column: "name",
          type: "varchar(255)",
          nullable: true,
          key: null,
          default: null,
        },
        {
          column: "created_at",
          type: "timestamptz",
          nullable: false,
          key: null,
          default: "now()",
        },
      ]
    );
  },

  getTableData: async (db, table) => {
    await delay(700);

    const rows = Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      name:
        table === "products"
          ? `Product ${i + 1}`
          : table === "customers"
          ? `Customer ${i + 1}`
          : `User ${i + 1}`,

      status: ["active", "pending", "inactive"][i % 3],

      created_at: new Date(Date.now() - i * 86400000)
        .toISOString()
        .split("T")[0],

      user_id: (i % 3) + 1,
    }));

    return {
      columns: ["id", "name", "status", "created_at", "user_id"],
      rows,
    };
  },

  executeQuery: async (db, sql) => {
    await delay(800);

    const upper = sql.trim().toUpperCase();

    if (upper.startsWith("SELECT")) {
      return {
        type: "select",

        columns: [
          "id",
          "name",
          "status",
          "created_at",
          "user_id",
        ],

        rows: Array.from({ length: 8 }, (_, i) => ({
          id: i + 1,

          name: `Customer ${i + 1}`,

          user_id: Math.floor(Math.random() * 100) + 1,

          status: ["active", "pending", "inactive"][i % 3],

          created_at: new Date(Date.now() - i * 86400000)
            .toISOString()
            .replace("T", " ")
            .slice(0, 19),
        })),

        duration:
          Math.floor(Math.random() * 80 + 10) + "ms",
      };
    }

    return {
      type: "mutation",
      message: "Query executed successfully.",
      affectedRows:
        Math.floor(Math.random() * 5) + 1,
      duration:
        Math.floor(Math.random() * 30 + 5) + "ms",
    };
  },
};
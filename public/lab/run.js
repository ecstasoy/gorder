globalThis.recording = {
  "revision": "fb97455d3055fac9e3442a2d9787c3157fcb3d8c",
  "modified": true,
  "runs": [
    {
      "scenario": "limited",
      "capturedAt": "2026-12-25T13:52:35.084Z",
      "quota": 12,
      "before": {
        "redis": 12,
        "mysql": 12
      },
      "after": {
        "redis": 0,
        "mysql": 0
      },
      "requests": [
        {
          "diner": 1,
          "sent": 0,
          "reply": 26,
          "outcome": "created",
          "observed": 63,
          "order": 1,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 2,
          "sent": 1,
          "reply": 30,
          "outcome": "sold_out"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 25,
          "outcome": "created",
          "observed": 64,
          "order": 2,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 4,
          "sent": 1,
          "reply": 25,
          "outcome": "sold_out"
        },
        {
          "diner": 5,
          "sent": 1,
          "reply": 25,
          "outcome": "created",
          "observed": 64,
          "order": 3,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 6,
          "sent": 1,
          "reply": 25,
          "outcome": "created",
          "observed": 64,
          "order": 4,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 7,
          "sent": 2,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 8,
          "sent": 2,
          "reply": 26,
          "outcome": "created",
          "observed": 64,
          "order": 5,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 9,
          "sent": 2,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 10,
          "sent": 2,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 11,
          "sent": 2,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 12,
          "sent": 2,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 13,
          "sent": 2,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 14,
          "sent": 2,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 15,
          "sent": 2,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 16,
          "sent": 2,
          "reply": 25,
          "outcome": "created",
          "observed": 63,
          "order": 6,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 17,
          "sent": 2,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 18,
          "sent": 2,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 19,
          "sent": 2,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 20,
          "sent": 2,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 21,
          "sent": 2,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 22,
          "sent": 2,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 23,
          "sent": 3,
          "reply": 26,
          "outcome": "created",
          "observed": 63,
          "order": 7,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 24,
          "sent": 3,
          "reply": 24,
          "outcome": "created",
          "observed": 63,
          "order": 8,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 25,
          "sent": 3,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 26,
          "sent": 3,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 27,
          "sent": 3,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 28,
          "sent": 3,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 29,
          "sent": 3,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 30,
          "sent": 3,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 31,
          "sent": 3,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 32,
          "sent": 3,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 33,
          "sent": 3,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 34,
          "sent": 3,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 35,
          "sent": 3,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 36,
          "sent": 3,
          "reply": 24,
          "outcome": "created",
          "observed": 63,
          "order": 9,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 37,
          "sent": 3,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 38,
          "sent": 3,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 39,
          "sent": 3,
          "reply": 42,
          "outcome": "sold_out"
        },
        {
          "diner": 40,
          "sent": 3,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 41,
          "sent": 3,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 42,
          "sent": 4,
          "reply": 31,
          "outcome": "created",
          "observed": 63,
          "order": 10,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 43,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 44,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 45,
          "sent": 4,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 46,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 47,
          "sent": 4,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 48,
          "sent": 4,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 49,
          "sent": 4,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 50,
          "sent": 4,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 51,
          "sent": 4,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 52,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 53,
          "sent": 4,
          "reply": 32,
          "outcome": "created",
          "observed": 64,
          "order": 11,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 54,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 55,
          "sent": 4,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 56,
          "sent": 4,
          "reply": 42,
          "outcome": "sold_out"
        },
        {
          "diner": 57,
          "sent": 4,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 58,
          "sent": 4,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 59,
          "sent": 4,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 60,
          "sent": 4,
          "reply": 25,
          "outcome": "sold_out"
        },
        {
          "diner": 61,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 62,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 63,
          "sent": 4,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 64,
          "sent": 4,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 65,
          "sent": 4,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 66,
          "sent": 4,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 67,
          "sent": 4,
          "reply": 30,
          "outcome": "sold_out"
        },
        {
          "diner": 68,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 69,
          "sent": 4,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 70,
          "sent": 4,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 71,
          "sent": 4,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 72,
          "sent": 4,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 73,
          "sent": 4,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 74,
          "sent": 4,
          "reply": 32,
          "outcome": "sold_out"
        },
        {
          "diner": 75,
          "sent": 5,
          "reply": 42,
          "outcome": "sold_out"
        },
        {
          "diner": 76,
          "sent": 5,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 77,
          "sent": 5,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 78,
          "sent": 5,
          "reply": 31,
          "outcome": "created",
          "observed": 63,
          "order": 12,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 79,
          "sent": 5,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 80,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 81,
          "sent": 5,
          "reply": 42,
          "outcome": "sold_out"
        },
        {
          "diner": 82,
          "sent": 5,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 83,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 84,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 85,
          "sent": 5,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 86,
          "sent": 5,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 87,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 88,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 89,
          "sent": 5,
          "reply": 31,
          "outcome": "sold_out"
        },
        {
          "diner": 90,
          "sent": 5,
          "reply": 26,
          "outcome": "sold_out"
        },
        {
          "diner": 91,
          "sent": 5,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 92,
          "sent": 5,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 93,
          "sent": 5,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 94,
          "sent": 5,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 95,
          "sent": 5,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 96,
          "sent": 5,
          "reply": 41,
          "outcome": "sold_out"
        },
        {
          "diner": 97,
          "sent": 5,
          "reply": 39,
          "outcome": "sold_out"
        },
        {
          "diner": 98,
          "sent": 5,
          "reply": 40,
          "outcome": "sold_out"
        },
        {
          "diner": 99,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 100,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        }
      ],
      "timeout": 9000,
      "release": {
        "order": 2,
        "cancelFailed": true,
        "retryFailed": true,
        "unblockedAt": 10705
      },
      "traces": [
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13346,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 73,
            "duration": 4060,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 479,
            "duration": 3383,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 507,
            "duration": 2806,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4163,
            "duration": 4925,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 9104,
            "duration": 140,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 14544,
            "duration": 29459,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 14548,
            "duration": 29378,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 14593,
            "duration": 1560,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 15280,
            "duration": 540,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 15284,
            "duration": 505,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 16158,
            "duration": 18594,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 16410,
            "duration": 18294,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 16453,
            "duration": 18236,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 16478,
            "duration": 18203,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 34766,
            "duration": 7462,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 42863,
            "duration": 591,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9351108,
            "duration": 956,
            "parent": 7
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14645,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 134,
            "duration": 2800,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 431,
            "duration": 1038,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 523,
            "duration": 900,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2949,
            "duration": 11666,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12264,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 71,
            "duration": 5757,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 535,
            "duration": 4955,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 543,
            "duration": 4927,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5841,
            "duration": 2783,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8628,
            "duration": 76,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 11492,
            "duration": 29441,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 11555,
            "duration": 29184,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 12052,
            "duration": 1109,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12287,
            "duration": 423,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12519,
            "duration": 81,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 13173,
            "duration": 24098,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13544,
            "duration": 23592,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13583,
            "duration": 23517,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13640,
            "duration": 23444,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 37287,
            "duration": 1872,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 320156,
            "duration": 33,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9322688,
            "duration": 5485,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9324396,
            "duration": 3588,
            "parent": 17,
            "kind": "client",
            "error": true
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9324547,
            "duration": 3236,
            "parent": 18,
            "kind": "server",
            "error": true
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9324605,
            "duration": 3091,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9324631,
            "duration": 3002,
            "parent": 20,
            "error": true
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9819138,
            "duration": 51,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12635,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 60,
            "duration": 8189,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 521,
            "duration": 6016,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1757,
            "duration": 4773,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8274,
            "duration": 4175,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12178,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 54,
            "duration": 8829,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 538,
            "duration": 4095,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 550,
            "duration": 4068,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8893,
            "duration": 2554,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 11464,
            "duration": 68,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 14236,
            "duration": 28349,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 14241,
            "duration": 28257,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 14720,
            "duration": 1032,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 15450,
            "duration": 24,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 15459,
            "duration": 7,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 15756,
            "duration": 23873,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 16081,
            "duration": 23487,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 16099,
            "duration": 23447,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 16279,
            "duration": 23260,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 39639,
            "duration": 1007,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 337199,
            "duration": 47,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9340658,
            "duration": 4942,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9343378,
            "duration": 2157,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9343572,
            "duration": 1827,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9343607,
            "duration": 1764,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9343636,
            "duration": 1719,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9824450,
            "duration": 16,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12298,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 54,
            "duration": 5094,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 183,
            "duration": 4554,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 219,
            "duration": 4513,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5164,
            "duration": 3504,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8675,
            "duration": 60,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 11645,
            "duration": 28564,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 11652,
            "duration": 28176,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 12217,
            "duration": 936,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12291,
            "duration": 371,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12565,
            "duration": 34,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 13168,
            "duration": 19364,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13449,
            "duration": 18975,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13498,
            "duration": 18888,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13531,
            "duration": 18839,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 32552,
            "duration": 3038,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 317428,
            "duration": 60,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9321649,
            "duration": 4871,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9324375,
            "duration": 2096,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9324656,
            "duration": 1629,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9324689,
            "duration": 1557,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9324715,
            "duration": 1504,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9817142,
            "duration": 38,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12843,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 532,
            "duration": 10527,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3070,
            "duration": 2765,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3707,
            "duration": 2105,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11750,
            "duration": 1067,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12507,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 7928,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3412,
            "duration": 960,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3436,
            "duration": 916,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7963,
            "duration": 716,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8681,
            "duration": 15,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 13892,
            "duration": 28395,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 13909,
            "duration": 28300,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 14230,
            "duration": 400,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 14409,
            "duration": 43,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 14430,
            "duration": 10,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 14644,
            "duration": 18648,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 15072,
            "duration": 18116,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 15087,
            "duration": 18093,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 15702,
            "duration": 17474,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 33301,
            "duration": 2456,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 40399,
            "duration": 354,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9342557,
            "duration": 3461,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9344425,
            "duration": 1560,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9344606,
            "duration": 1309,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9344642,
            "duration": 1261,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9344668,
            "duration": 1224,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9824813,
            "duration": 17,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12765,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 12349,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 272,
            "duration": 7113,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 282,
            "duration": 7092,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12381,
            "duration": 363,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 25080,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 24897,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1667,
            "duration": 23150,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2273,
            "duration": 22537,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 24934,
            "duration": 129,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24398,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 23975,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1600,
            "duration": 22059,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1609,
            "duration": 22044,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 24001,
            "duration": 391,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10917,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 9,
            "duration": 9782,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1472,
            "duration": 3039,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1483,
            "duration": 3016,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10122,
            "duration": 784,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13984,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1480,
            "duration": 10490,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3038,
            "duration": 3731,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3068,
            "duration": 3673,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11976,
            "duration": 1995,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11701,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1616,
            "duration": 9632,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3159,
            "duration": 2638,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3166,
            "duration": 2621,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11257,
            "duration": 422,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 26224,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2483,
            "duration": 23451,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 4646,
            "duration": 20952,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 4658,
            "duration": 20928,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 25939,
            "duration": 275,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11135,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 6788,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2653,
            "duration": 2767,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2673,
            "duration": 2734,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6815,
            "duration": 981,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 7798,
            "duration": 2475,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 13086,
            "duration": 29312,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 13092,
            "duration": 29170,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 13550,
            "duration": 1053,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 14253,
            "duration": 56,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 14281,
            "duration": 9,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 14608,
            "duration": 19884,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14984,
            "duration": 18675,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 15020,
            "duration": 18627,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 15048,
            "duration": 18594,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 34518,
            "duration": 2829,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 40699,
            "duration": 220,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9347481,
            "duration": 3505,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9349224,
            "duration": 1739,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9349388,
            "duration": 1445,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9349420,
            "duration": 1388,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9349448,
            "duration": 1345,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9826635,
            "duration": 24,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 30179,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1768,
            "duration": 27872,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3301,
            "duration": 25930,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3308,
            "duration": 25909,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 29664,
            "duration": 498,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12982,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1892,
            "duration": 10935,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 4191,
            "duration": 2063,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 4200,
            "duration": 2048,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12834,
            "duration": 136,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24086,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 23653,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1576,
            "duration": 21750,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1580,
            "duration": 21740,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23677,
            "duration": 400,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12201,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 9468,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1375,
            "duration": 2627,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1712,
            "duration": 2258,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9699,
            "duration": 2487,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12380,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 10295,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2014,
            "duration": 3338,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2025,
            "duration": 3314,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10311,
            "duration": 2059,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12169,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 5557,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1665,
            "duration": 1645,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1682,
            "duration": 1618,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5581,
            "duration": 6557,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10733,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 5593,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1699,
            "duration": 2368,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1711,
            "duration": 2343,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5621,
            "duration": 960,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6587,
            "duration": 24,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 11839,
            "duration": 27204,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 11842,
            "duration": 27150,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 11906,
            "duration": 1596,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12583,
            "duration": 639,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 13058,
            "duration": 145,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 13507,
            "duration": 22955,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13804,
            "duration": 22601,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13826,
            "duration": 22561,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13858,
            "duration": 22519,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 36471,
            "duration": 1329,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 323914,
            "duration": 21,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9327335,
            "duration": 3078,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9328927,
            "duration": 1442,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9329094,
            "duration": 1189,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9329121,
            "duration": 1146,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9329139,
            "duration": 1115,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9819084,
            "duration": 18,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11085,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 54,
            "duration": 7521,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3268,
            "duration": 1986,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3300,
            "duration": 1942,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7582,
            "duration": 3304,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 10892,
            "duration": 21,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 13148,
            "duration": 29613,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 13153,
            "duration": 29228,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 13676,
            "duration": 877,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 14374,
            "duration": 43,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 14395,
            "duration": 10,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 14565,
            "duration": 17186,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14819,
            "duration": 16803,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 14843,
            "duration": 16766,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 14884,
            "duration": 16719,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 31795,
            "duration": 7542,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 40589,
            "duration": 684,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9345485,
            "duration": 2907,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9346928,
            "duration": 1361,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9347121,
            "duration": 1057,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9347136,
            "duration": 1031,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9347150,
            "duration": 1008,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9825774,
            "duration": 27,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24858,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 24591,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1666,
            "duration": 22881,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1674,
            "duration": 22867,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 24607,
            "duration": 242,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10789,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1260,
            "duration": 2571,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1935,
            "duration": 1748,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1942,
            "duration": 1731,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3841,
            "duration": 6939,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11502,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 8885,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 932,
            "duration": 4785,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3977,
            "duration": 1735,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8904,
            "duration": 2575,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20592,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 20387,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 910,
            "duration": 19454,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 913,
            "duration": 19376,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20424,
            "duration": 147,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21799,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 20855,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 135,
            "duration": 20582,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 151,
            "duration": 20536,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20903,
            "duration": 881,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22395,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 40,
            "duration": 22064,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 631,
            "duration": 21400,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 644,
            "duration": 21378,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22113,
            "duration": 257,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23836,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 23538,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2274,
            "duration": 20948,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2281,
            "duration": 20916,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23557,
            "duration": 255,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23665,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 51,
            "duration": 23340,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2122,
            "duration": 20917,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2129,
            "duration": 20898,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23398,
            "duration": 252,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9608,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 192,
            "duration": 9023,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2274,
            "duration": 1583,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2300,
            "duration": 1533,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9223,
            "duration": 373,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24227,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 43,
            "duration": 23923,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1065,
            "duration": 22817,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1070,
            "duration": 22804,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23970,
            "duration": 252,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9891,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 9298,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2273,
            "duration": 892,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2311,
            "duration": 847,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9331,
            "duration": 546,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8555,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 51,
            "duration": 4842,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 783,
            "duration": 1973,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 799,
            "duration": 1772,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4907,
            "duration": 109,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5019,
            "duration": 19,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 10338,
            "duration": 28491,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 10343,
            "duration": 28343,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 10457,
            "duration": 1585,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11083,
            "duration": 25,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11096,
            "duration": 4,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12049,
            "duration": 23755,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12328,
            "duration": 23342,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12340,
            "duration": 23304,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12356,
            "duration": 23278,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 35822,
            "duration": 691,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 326498,
            "duration": 38,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9330338,
            "duration": 4147,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9332537,
            "duration": 1910,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9332715,
            "duration": 1591,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9332750,
            "duration": 1533,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9332778,
            "duration": 1490,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9819286,
            "duration": 35,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23218,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 22939,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 984,
            "duration": 21927,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1530,
            "duration": 21365,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22956,
            "duration": 251,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11204,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1367,
            "duration": 2720,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2132,
            "duration": 1721,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2141,
            "duration": 1665,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4097,
            "duration": 7094,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 26679,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1422,
            "duration": 24554,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5603,
            "duration": 20354,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5610,
            "duration": 20312,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 25986,
            "duration": 641,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11580,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 9674,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1451,
            "duration": 2990,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1461,
            "duration": 2972,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9709,
            "duration": 1863,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24596,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 24378,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1635,
            "duration": 22537,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1644,
            "duration": 22521,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 24401,
            "duration": 190,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11160,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 2827,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1618,
            "duration": 1113,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1623,
            "duration": 1094,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2874,
            "duration": 2987,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5865,
            "duration": 35,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 11171,
            "duration": 29363,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 11183,
            "duration": 29125,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 11592,
            "duration": 1086,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12324,
            "duration": 48,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12346,
            "duration": 10,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12685,
            "duration": 17340,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12974,
            "duration": 17006,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12990,
            "duration": 16978,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13005,
            "duration": 16958,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 30040,
            "duration": 6762,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 38639,
            "duration": 335,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9341775,
            "duration": 4234,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9344273,
            "duration": 1686,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9344387,
            "duration": 1455,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9344411,
            "duration": 1415,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9344432,
            "duration": 1378,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9823354,
            "duration": 15,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23927,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 23623,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1961,
            "duration": 21538,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3496,
            "duration": 19996,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23640,
            "duration": 261,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23463,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 23054,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1032,
            "duration": 21891,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 4104,
            "duration": 18813,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23075,
            "duration": 383,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9938,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 9592,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1680,
            "duration": 3183,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 4703,
            "duration": 153,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9617,
            "duration": 303,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24178,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 23748,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1577,
            "duration": 21837,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1589,
            "duration": 21811,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23764,
            "duration": 406,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21761,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 21098,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 865,
            "duration": 19910,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 870,
            "duration": 19897,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21118,
            "duration": 635,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23632,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 23470,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 689,
            "duration": 22676,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 695,
            "duration": 22651,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23498,
            "duration": 116,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23407,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5515,
            "duration": 17262,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5651,
            "duration": 16548,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5659,
            "duration": 16535,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22784,
            "duration": 600,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21941,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 61,
            "duration": 21658,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 732,
            "duration": 20669,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 737,
            "duration": 20651,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21723,
            "duration": 205,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22696,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 22065,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 269,
            "duration": 21260,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 275,
            "duration": 21225,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22098,
            "duration": 592,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22220,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 21369,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 676,
            "duration": 20573,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 792,
            "duration": 20422,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21476,
            "duration": 728,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9807,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 38,
            "duration": 1839,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 817,
            "duration": 567,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 834,
            "duration": 544,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1882,
            "duration": 2118,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4003,
            "duration": 26,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 9091,
            "duration": 27373,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 9102,
            "duration": 27098,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 9263,
            "duration": 1531,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 9863,
            "duration": 16,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 9873,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 10802,
            "duration": 22341,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 11109,
            "duration": 21887,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 11121,
            "duration": 21858,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 11133,
            "duration": 21838,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 33155,
            "duration": 1891,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 316859,
            "duration": 24,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9320946,
            "duration": 4036,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9323498,
            "duration": 1462,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9323658,
            "duration": 1206,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9323682,
            "duration": 1168,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9323698,
            "duration": 1141,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9815553,
            "duration": 28,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19117,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 18524,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 885,
            "duration": 17627,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 895,
            "duration": 17609,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18559,
            "duration": 548,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22059,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 21665,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 801,
            "duration": 20553,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 811,
            "duration": 20535,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21689,
            "duration": 361,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21675,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 20982,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 867,
            "duration": 19661,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 873,
            "duration": 19648,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21012,
            "duration": 658,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21917,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 20672,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 987,
            "duration": 19631,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1012,
            "duration": 19600,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20697,
            "duration": 1160,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21488,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 20816,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 724,
            "duration": 19608,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 730,
            "duration": 19596,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20832,
            "duration": 645,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19513,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 19324,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 707,
            "duration": 18517,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 718,
            "duration": 18497,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19345,
            "duration": 160,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3976,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 3592,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2850,
            "duration": 432,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2902,
            "duration": 348,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3628,
            "duration": 340,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22208,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2509,
            "duration": 19480,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3465,
            "duration": 18449,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3470,
            "duration": 18436,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21997,
            "duration": 206,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 18687,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 18464,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 173,
            "duration": 18248,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 185,
            "duration": 18229,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18491,
            "duration": 176,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8907,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 160,
            "duration": 1229,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 472,
            "duration": 657,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 487,
            "duration": 526,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1393,
            "duration": 7497,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19668,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 18349,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 293,
            "duration": 17896,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 299,
            "duration": 17878,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18382,
            "duration": 1279,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6287,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 4376,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 889,
            "duration": 299,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 894,
            "duration": 287,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4406,
            "duration": 1871,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19775,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 34,
            "duration": 19532,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 907,
            "duration": 18494,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 912,
            "duration": 18482,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19573,
            "duration": 166,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2047,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 1414,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 100,
            "duration": 1115,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 108,
            "duration": 1079,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1443,
            "duration": 587,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19360,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 18767,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 896,
            "duration": 17706,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 901,
            "duration": 17692,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18785,
            "duration": 567,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 18617,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 18386,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1021,
            "duration": 17318,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1024,
            "duration": 17307,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18408,
            "duration": 179,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23728,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 23307,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1035,
            "duration": 21786,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1040,
            "duration": 21773,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23327,
            "duration": 394,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22035,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 21344,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1009,
            "duration": 20004,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1015,
            "duration": 19985,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21364,
            "duration": 662,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21051,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 20629,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 419,
            "duration": 19887,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 442,
            "duration": 19841,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20652,
            "duration": 392,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20001,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 19856,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1053,
            "duration": 18800,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1058,
            "duration": 18789,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19887,
            "duration": 104,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8535,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 603,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 250,
            "duration": 295,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 264,
            "duration": 262,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 917,
            "duration": 7599,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22076,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7,
            "duration": 21416,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 902,
            "duration": 20117,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 906,
            "duration": 20019,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21428,
            "duration": 634,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4390,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 3920,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 122,
            "duration": 351,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 129,
            "duration": 332,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3952,
            "duration": 398,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20319,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 20167,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1062,
            "duration": 19057,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1066,
            "duration": 19045,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20186,
            "duration": 127,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8916,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 1148,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 773,
            "duration": 294,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 786,
            "duration": 268,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1180,
            "duration": 4656,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5847,
            "duration": 426,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 8594,
            "duration": 28263,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 8599,
            "duration": 28057,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 8897,
            "duration": 1091,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 9137,
            "duration": 511,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 9141,
            "duration": 1,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 10009,
            "duration": 24395,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10319,
            "duration": 24044,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10333,
            "duration": 24018,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10344,
            "duration": 24001,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 34415,
            "duration": 505,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 328454,
            "duration": 33,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9332094,
            "duration": 3390,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9333701,
            "duration": 1749,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9333900,
            "duration": 1461,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9333927,
            "duration": 1395,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9333950,
            "duration": 1349,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9818135,
            "duration": 20,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19463,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 8,
            "duration": 19008,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 902,
            "duration": 17988,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 905,
            "duration": 17979,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19021,
            "duration": 435,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21237,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 20506,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2817,
            "duration": 17667,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2828,
            "duration": 17639,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20538,
            "duration": 565,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23452,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 93,
            "duration": 22674,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 203,
            "duration": 22294,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2172,
            "duration": 20318,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22772,
            "duration": 669,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23793,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 23663,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 881,
            "duration": 22711,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 884,
            "duration": 22700,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 23685,
            "duration": 98,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22101,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 21410,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 897,
            "duration": 20148,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 902,
            "duration": 20137,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21428,
            "duration": 659,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21617,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 20928,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 691,
            "duration": 19871,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 696,
            "duration": 19853,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20947,
            "duration": 655,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22094,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 21873,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 544,
            "duration": 21205,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 556,
            "duration": 21187,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21896,
            "duration": 170,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4681,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 3780,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2685,
            "duration": 827,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2717,
            "duration": 783,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3813,
            "duration": 856,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23311,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 22604,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5331,
            "duration": 16816,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5343,
            "duration": 16767,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 22629,
            "duration": 652,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22020,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 9,
            "duration": 21456,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1040,
            "duration": 20242,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1044,
            "duration": 20225,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21471,
            "duration": 537,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7820,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 5813,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 117,
            "duration": 591,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 123,
            "duration": 528,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5922,
            "duration": 1888,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 1790,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 1318,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 149,
            "duration": 1062,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 154,
            "duration": 1042,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1523,
            "duration": 258,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20722,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 20482,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 169,
            "duration": 20116,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 179,
            "duration": 20098,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20523,
            "duration": 193,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21278,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 34,
            "duration": 20710,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 368,
            "duration": 20227,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 380,
            "duration": 20210,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20748,
            "duration": 518,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20283,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 20151,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 926,
            "duration": 19210,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 929,
            "duration": 19202,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20167,
            "duration": 94,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15346,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 15050,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 908,
            "duration": 13814,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 930,
            "duration": 13755,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 15085,
            "duration": 254,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 17478,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 16157,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 758,
            "duration": 15100,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 763,
            "duration": 15085,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 16197,
            "duration": 1276,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20457,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 20296,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1075,
            "duration": 19206,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1083,
            "duration": 19192,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20333,
            "duration": 101,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20380,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1886,
            "duration": 18222,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2731,
            "duration": 17241,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2737,
            "duration": 17227,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20113,
            "duration": 260,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19357,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 8,
            "duration": 19094,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1034,
            "duration": 17781,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1038,
            "duration": 17767,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19108,
            "duration": 239,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22027,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 21366,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1016,
            "duration": 20095,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1021,
            "duration": 20060,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 21380,
            "duration": 559,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 19458,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 19063,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 78,
            "duration": 18950,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 285,
            "duration": 18730,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19087,
            "duration": 362,
            "parent": 0
          }
        ]
      ],
      "orderTraces": [
        [
          {
            "kind": "payment",
            "at": 803717,
            "spans": [
              {
                "service": "order",
                "operation": "rabbitmq.order.paid.consume",
                "start": 0,
                "duration": 4110,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 1762,
                "duration": 2274,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 1983,
                "duration": 1947,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 2113,
                "duration": 1785,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 2147,
                "duration": 1675,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 3827881,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 2709,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 41,
                "duration": 2617,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 358,
                "duration": 2107,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 427,
                "duration": 1982,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 851,
                "duration": 1523,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 5829265,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 1271,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 17,
                "duration": 1245,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 186,
                "duration": 980,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 222,
                "duration": 923,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 281,
                "duration": 845,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 7826916,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 898,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 11,
                "duration": 875,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 135,
                "duration": 677,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 160,
                "duration": 636,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 193,
                "duration": 591,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 9832755,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 599,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 19,
                "duration": 576,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 75,
                "duration": 491,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 86,
                "duration": 471,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 94,
                "duration": 455,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 11832101,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 981,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 6,
                "duration": 969,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 76,
                "duration": 852,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 88,
                "duration": 828,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 98,
                "duration": 811,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9828845,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1692,
                "parent": null,
                "error": true
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 1645,
                "parent": 0,
                "kind": "client",
                "error": true
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 113,
                "duration": 1489,
                "parent": 1,
                "kind": "server",
                "error": true
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 125,
                "duration": 1440,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 143,
                "duration": 1361,
                "parent": 3,
                "error": true
              }
            ]
          },
          {
            "kind": "release",
            "at": 11828463,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1272,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 8,
                "duration": 1256,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 104,
                "duration": 1089,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 118,
                "duration": 1059,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 129,
                "duration": 1036,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9835840,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 649,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 641,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 67,
                "duration": 545,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 79,
                "duration": 523,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 89,
                "duration": 507,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11835853,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 630,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 618,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 54,
                "duration": 526,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 60,
                "duration": 512,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 66,
                "duration": 499,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9827681,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1161,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 14,
                "duration": 1136,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 175,
                "duration": 878,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 202,
                "duration": 825,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 223,
                "duration": 788,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11826966,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1493,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 38,
                "duration": 1445,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 297,
                "duration": 1084,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 343,
                "duration": 1011,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 379,
                "duration": 955,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9830549,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 932,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 8,
                "duration": 919,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 161,
                "duration": 705,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 185,
                "duration": 666,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 203,
                "duration": 637,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11829745,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 915,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 8,
                "duration": 901,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 93,
                "duration": 748,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 113,
                "duration": 716,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 126,
                "duration": 678,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9833870,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 559,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 540,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 59,
                "duration": 431,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 69,
                "duration": 406,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 77,
                "duration": 390,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11833984,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 710,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 702,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 66,
                "duration": 577,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 83,
                "duration": 550,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 91,
                "duration": 534,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9835142,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 696,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 688,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 71,
                "duration": 575,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 79,
                "duration": 553,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 87,
                "duration": 539,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11835288,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 563,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 556,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 69,
                "duration": 445,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 79,
                "duration": 428,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 88,
                "duration": 412,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9831484,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 646,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 636,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 81,
                "duration": 521,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 95,
                "duration": 496,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 106,
                "duration": 469,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11830663,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 821,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 808,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 100,
                "duration": 629,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 113,
                "duration": 607,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 126,
                "duration": 590,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9836491,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 423,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 417,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 46,
                "duration": 345,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 53,
                "duration": 333,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 59,
                "duration": 321,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11836485,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 457,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 447,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 60,
                "duration": 351,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 68,
                "duration": 336,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 76,
                "duration": 324,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9833356,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 512,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 505,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 60,
                "duration": 416,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 67,
                "duration": 403,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 73,
                "duration": 392,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11833085,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 895,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 884,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 231,
                "duration": 605,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 240,
                "duration": 586,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 252,
                "duration": 566,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9834435,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 705,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 12,
                "duration": 688,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 102,
                "duration": 494,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 113,
                "duration": 472,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 124,
                "duration": 455,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11834697,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 589,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 576,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 46,
                "duration": 483,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 52,
                "duration": 467,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 58,
                "duration": 454,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 9832132,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 621,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 613,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 95,
                "duration": 483,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 104,
                "duration": 466,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 113,
                "duration": 451,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 11831487,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 611,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 12,
                "duration": 593,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 65,
                "duration": 469,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 74,
                "duration": 448,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 83,
                "duration": 434,
                "parent": 3
              }
            ]
          }
        ]
      ],
      "snapshots": [
        {
          "at": 614,
          "redis": 0,
          "mysql": 0,
          "states": [
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 1346,
          "redis": 0,
          "mysql": 0,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 10498,
          "redis": 0,
          "mysql": 10,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "held"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        },
        {
          "at": 12125,
          "redis": 0,
          "mysql": 11,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        }
      ]
    },
    {
      "scenario": "repeat",
      "capturedAt": "2026-12-25T13:52:48.535Z",
      "quota": 12,
      "before": {
        "redis": 12,
        "mysql": 12
      },
      "after": {
        "redis": 2,
        "mysql": 2
      },
      "requests": [
        {
          "diner": 1,
          "sent": 0,
          "reply": 15,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 0,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 0,
          "reply": 15,
          "outcome": "created",
          "observed": 27,
          "order": 1,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 4,
          "sent": 0,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 0,
          "reply": 15,
          "outcome": "created",
          "observed": 27,
          "order": 2,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 6,
          "sent": 0,
          "reply": 19,
          "outcome": "created",
          "observed": 38,
          "order": 3,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 7,
          "sent": 0,
          "reply": 15,
          "outcome": "created",
          "observed": 27,
          "order": 4,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 8,
          "sent": 0,
          "reply": 15,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 1,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 1,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 1,
          "reply": 15,
          "outcome": "created",
          "observed": 38,
          "order": 5,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 2,
          "sent": 1,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 1,
          "reply": 19,
          "outcome": "created",
          "observed": 27,
          "order": 6,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 5,
          "sent": 1,
          "reply": 16,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 1,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 1,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 1,
          "reply": 15,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 1,
          "reply": 16,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 1,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 1,
          "reply": 15,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 1,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 24,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 1,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 1,
          "reply": 14,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 1,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 1,
          "reply": 16,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 1,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 1,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 1,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 1,
          "reply": 14,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 1,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 1,
          "reply": 16,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 2,
          "reply": 16,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 2,
          "reply": 22,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 2,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 2,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 2,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 2,
          "reply": 14,
          "outcome": "created",
          "observed": 38,
          "order": 7,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 9,
          "sent": 2,
          "reply": 18,
          "outcome": "created",
          "observed": 27,
          "order": 8,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 10,
          "sent": 2,
          "reply": 18,
          "outcome": "created",
          "observed": 27,
          "order": 9,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 1,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 2,
          "reply": 18,
          "outcome": "created",
          "observed": 38,
          "order": 10,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 3,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 2,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 2,
          "reply": 22,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 2,
          "reply": 18,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 2,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 2,
          "reply": 23,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 2,
          "reply": 22,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 2,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 2,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 2,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 3,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 3,
          "reply": 22,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 3,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 3,
          "reply": 19,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 3,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 3,
          "reply": 25,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 3,
          "reply": 23,
          "outcome": "duplicate"
        },
        {
          "diner": 1,
          "sent": 3,
          "reply": 23,
          "outcome": "duplicate"
        },
        {
          "diner": 2,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 3,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 4,
          "sent": 3,
          "reply": 22,
          "outcome": "duplicate"
        },
        {
          "diner": 5,
          "sent": 3,
          "reply": 23,
          "outcome": "duplicate"
        },
        {
          "diner": 6,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        },
        {
          "diner": 7,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 8,
          "sent": 3,
          "reply": 21,
          "outcome": "duplicate"
        },
        {
          "diner": 9,
          "sent": 3,
          "reply": 17,
          "outcome": "duplicate"
        },
        {
          "diner": 10,
          "sent": 3,
          "reply": 20,
          "outcome": "duplicate"
        }
      ],
      "timeout": 9000,
      "release": {
        "order": 2,
        "cancelFailed": true,
        "retryFailed": true,
        "unblockedAt": 10629
      },
      "traces": [
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7824,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 40,
            "duration": 3715,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 682,
            "duration": 2912,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 786,
            "duration": 2793,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3772,
            "duration": 4043,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9961,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 839,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 246,
            "duration": 547,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 271,
            "duration": 485,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 897,
            "duration": 9054,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7131,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 3029,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 276,
            "duration": 2662,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 298,
            "duration": 2621,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3062,
            "duration": 2558,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5629,
            "duration": 185,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7090,
            "duration": 10490,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7098,
            "duration": 10318,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7424,
            "duration": 1751,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 9104,
            "duration": 28,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 9116,
            "duration": 3,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9184,
            "duration": 6018,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 9443,
            "duration": 5648,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 9454,
            "duration": 5614,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 9471,
            "duration": 5587,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 15220,
            "duration": 691,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 374150,
            "duration": 31,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9380238,
            "duration": 1808,
            "parent": 7
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10256,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 1096,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 389,
            "duration": 514,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 414,
            "duration": 456,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1159,
            "duration": 9084,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5798,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 2951,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 639,
            "duration": 1857,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 666,
            "duration": 1810,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3022,
            "duration": 2437,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5467,
            "duration": 155,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6879,
            "duration": 11397,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6908,
            "duration": 11295,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 10907,
            "duration": 1133,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11334,
            "duration": 23,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11343,
            "duration": 6,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12067,
            "duration": 4975,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12331,
            "duration": 4607,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12343,
            "duration": 4584,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12350,
            "duration": 4572,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 17064,
            "duration": 453,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 382269,
            "duration": 31,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9385104,
            "duration": 5721,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9387691,
            "duration": 3043,
            "parent": 17,
            "kind": "client",
            "error": true
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9387935,
            "duration": 2718,
            "parent": 18,
            "kind": "server",
            "error": true
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9387970,
            "duration": 2642,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9388000,
            "duration": 2540,
            "parent": 20,
            "error": true
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9877327,
            "duration": 118,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9627,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 188,
            "duration": 7354,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 567,
            "duration": 2544,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 576,
            "duration": 2512,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7549,
            "duration": 563,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8115,
            "duration": 160,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 9206,
            "duration": 10584,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 9218,
            "duration": 10425,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 9769,
            "duration": 4192,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 13875,
            "duration": 9,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 13878,
            "duration": 1,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 14000,
            "duration": 4668,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14175,
            "duration": 4378,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 14191,
            "duration": 4339,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 14212,
            "duration": 4299,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 18676,
            "duration": 160,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 394270,
            "duration": 15,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9396124,
            "duration": 4051,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9397743,
            "duration": 2390,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9397986,
            "duration": 2002,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9398020,
            "duration": 1949,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9398049,
            "duration": 1911,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9889657,
            "duration": 70,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5694,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 50,
            "duration": 2205,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 342,
            "duration": 1410,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 351,
            "duration": 1386,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2276,
            "duration": 3101,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5381,
            "duration": 17,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6572,
            "duration": 10471,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6582,
            "duration": 10339,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6864,
            "duration": 1873,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8446,
            "duration": 97,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8522,
            "duration": 5,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 8743,
            "duration": 5498,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 8811,
            "duration": 5243,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 8829,
            "duration": 5215,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 8857,
            "duration": 5182,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 14260,
            "duration": 796,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 370058,
            "duration": 53,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9375155,
            "duration": 8865,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9379357,
            "duration": 4612,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9379777,
            "duration": 4045,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9379813,
            "duration": 3975,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9379852,
            "duration": 3915,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9871423,
            "duration": 105,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6963,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 60,
            "duration": 6685,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 490,
            "duration": 3009,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 496,
            "duration": 2988,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6758,
            "duration": 190,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7931,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 7377,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 383,
            "duration": 2548,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 403,
            "duration": 2517,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7413,
            "duration": 506,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10973,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 7446,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 399,
            "duration": 3208,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 405,
            "duration": 3188,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7471,
            "duration": 3492,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6857,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 58,
            "duration": 2757,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 440,
            "duration": 1951,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 459,
            "duration": 1916,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2823,
            "duration": 2471,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5301,
            "duration": 152,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6654,
            "duration": 12897,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6669,
            "duration": 12508,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6835,
            "duration": 541,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 7054,
            "duration": 47,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 7075,
            "duration": 8,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 7390,
            "duration": 10415,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13295,
            "duration": 4458,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13309,
            "duration": 4418,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13330,
            "duration": 4388,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 17810,
            "duration": 298,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 392991,
            "duration": 21,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9396313,
            "duration": 5669,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9399570,
            "duration": 2372,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9399741,
            "duration": 2069,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9399778,
            "duration": 2007,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9399817,
            "duration": 1949,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9892089,
            "duration": 91,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7994,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 6892,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 380,
            "duration": 2569,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 395,
            "duration": 2544,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6932,
            "duration": 1040,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7926,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 56,
            "duration": 7112,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 259,
            "duration": 2499,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 270,
            "duration": 2476,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7174,
            "duration": 746,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9425,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 49,
            "duration": 7274,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 318,
            "duration": 3169,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 326,
            "duration": 3149,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7327,
            "duration": 670,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8009,
            "duration": 49,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 8972,
            "duration": 9094,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 8987,
            "duration": 8888,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 10679,
            "duration": 1042,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 10871,
            "duration": 149,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 10994,
            "duration": 12,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 11733,
            "duration": 4427,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 11875,
            "duration": 4217,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 11890,
            "duration": 4188,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 11911,
            "duration": 4160,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 16171,
            "duration": 463,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 377927,
            "duration": 43,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9381334,
            "duration": 4304,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9383681,
            "duration": 1902,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9383862,
            "duration": 1634,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9383884,
            "duration": 1592,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9383909,
            "duration": 1537,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9875057,
            "duration": 67,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6673,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 3772,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 297,
            "duration": 2342,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 303,
            "duration": 2323,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3811,
            "duration": 2840,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8976,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 6808,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1151,
            "duration": 2012,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1161,
            "duration": 1946,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6835,
            "duration": 2136,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10134,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 6779,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1156,
            "duration": 2488,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1163,
            "duration": 2469,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6826,
            "duration": 3281,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5542,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 53,
            "duration": 4867,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2235,
            "duration": 2458,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2251,
            "duration": 2434,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4929,
            "duration": 568,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6678,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 5904,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 914,
            "duration": 1836,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 935,
            "duration": 1800,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5930,
            "duration": 721,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9560,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 6869,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 892,
            "duration": 2266,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 949,
            "duration": 2183,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6919,
            "duration": 2626,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2985,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 2756,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1417,
            "duration": 1152,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1623,
            "duration": 938,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2782,
            "duration": 165,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9035,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 8852,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5906,
            "duration": 2781,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5910,
            "duration": 2769,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8891,
            "duration": 127,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8308,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 8102,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5893,
            "duration": 2092,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5898,
            "duration": 2062,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8132,
            "duration": 156,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8983,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 101,
            "duration": 8428,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1602,
            "duration": 6793,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1616,
            "duration": 6765,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8536,
            "duration": 433,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3046,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 2805,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1486,
            "duration": 1151,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1513,
            "duration": 1116,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2831,
            "duration": 176,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8875,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 37,
            "duration": 8167,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5960,
            "duration": 2144,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5966,
            "duration": 2122,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8224,
            "duration": 640,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3791,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 69,
            "duration": 3230,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1619,
            "duration": 1112,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1632,
            "duration": 1088,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3303,
            "duration": 431,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9328,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 44,
            "duration": 7396,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 3370,
            "duration": 3983,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 3374,
            "duration": 3958,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7446,
            "duration": 1835,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7155,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 5999,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1626,
            "duration": 3780,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1662,
            "duration": 3205,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6042,
            "duration": 1097,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7260,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 495,
            "duration": 5960,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2824,
            "duration": 3354,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2829,
            "duration": 3339,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6461,
            "duration": 786,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3439,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 59,
            "duration": 3030,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1717,
            "duration": 1290,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1725,
            "duration": 1277,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3102,
            "duration": 330,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9754,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 48,
            "duration": 2952,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1478,
            "duration": 1320,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1486,
            "duration": 1302,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3025,
            "duration": 6710,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4778,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 34,
            "duration": 4196,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2721,
            "duration": 733,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2730,
            "duration": 711,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4234,
            "duration": 529,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7896,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 7632,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1601,
            "duration": 4803,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1609,
            "duration": 4785,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7679,
            "duration": 202,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4233,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 25,
            "duration": 3702,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2000,
            "duration": 730,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2007,
            "duration": 712,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3736,
            "duration": 489,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6408,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 6254,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5952,
            "duration": 264,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5957,
            "duration": 239,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6289,
            "duration": 106,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8731,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 8235,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5817,
            "duration": 2328,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5845,
            "duration": 2289,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8260,
            "duration": 463,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8058,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 431,
            "duration": 7501,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2071,
            "duration": 4929,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2076,
            "duration": 4908,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7940,
            "duration": 97,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6712,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 167,
            "duration": 6361,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2274,
            "duration": 4231,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2279,
            "duration": 4217,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6534,
            "duration": 162,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8848,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 8592,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2637,
            "duration": 4930,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2646,
            "duration": 4905,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8646,
            "duration": 187,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5870,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 5493,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2505,
            "duration": 2824,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2513,
            "duration": 2803,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5544,
            "duration": 320,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8538,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 7486,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2701,
            "duration": 4609,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2706,
            "duration": 4595,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7513,
            "duration": 994,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8751,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 8275,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5919,
            "duration": 2289,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5925,
            "duration": 2276,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8306,
            "duration": 434,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8362,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 56,
            "duration": 8115,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2064,
            "duration": 5033,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2071,
            "duration": 5019,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8180,
            "duration": 154,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5862,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 92,
            "duration": 4882,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1668,
            "duration": 3098,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1674,
            "duration": 3084,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4979,
            "duration": 867,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10414,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 329,
            "duration": 9915,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1691,
            "duration": 8447,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2894,
            "duration": 7193,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10249,
            "duration": 151,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6613,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 5938,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2158,
            "duration": 3758,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2163,
            "duration": 3736,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5978,
            "duration": 628,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3620,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 1924,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1258,
            "duration": 485,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1273,
            "duration": 454,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1959,
            "duration": 1094,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 3241,
            "duration": 204,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 4200,
            "duration": 15322,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 4228,
            "duration": 15079,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 4747,
            "duration": 555,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 5156,
            "duration": 13,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 5161,
            "duration": 3,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 5316,
            "duration": 11943,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 11807,
            "duration": 5358,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 11811,
            "duration": 5338,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 11822,
            "duration": 5322,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 17278,
            "duration": 257,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 397935,
            "duration": 37,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9401222,
            "duration": 4320,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9403227,
            "duration": 2265,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9403426,
            "duration": 1928,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9403458,
            "duration": 1868,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9403484,
            "duration": 1795,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9894939,
            "duration": 159,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6385,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 4101,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1494,
            "duration": 2040,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1502,
            "duration": 2006,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4132,
            "duration": 337,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4476,
            "duration": 806,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 4919,
            "duration": 11560,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 4925,
            "duration": 11386,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 5392,
            "duration": 6628,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11906,
            "duration": 17,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11913,
            "duration": 4,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12034,
            "duration": 3330,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12117,
            "duration": 3182,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12122,
            "duration": 3154,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12149,
            "duration": 3117,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 15371,
            "duration": 192,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 384215,
            "duration": 21,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9388139,
            "duration": 4013,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9390347,
            "duration": 1755,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9390521,
            "duration": 1511,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9390558,
            "duration": 1454,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9390582,
            "duration": 1412,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9879827,
            "duration": 54,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6172,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 218,
            "duration": 2660,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1938,
            "duration": 469,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1952,
            "duration": 437,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2894,
            "duration": 1999,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 4898,
            "duration": 388,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 5458,
            "duration": 11014,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 5470,
            "duration": 10919,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6230,
            "duration": 696,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 6643,
            "duration": 54,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 6655,
            "duration": 33,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 6937,
            "duration": 8744,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 11946,
            "duration": 3629,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 11951,
            "duration": 3613,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 11957,
            "duration": 3603,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 15688,
            "duration": 150,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 388233,
            "duration": 31,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9391988,
            "duration": 4424,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9393759,
            "duration": 2602,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9394008,
            "duration": 2240,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9394081,
            "duration": 2127,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9394117,
            "duration": 2056,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9883562,
            "duration": 99,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8945,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 41,
            "duration": 3002,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1491,
            "duration": 1507,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1498,
            "duration": 1489,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3057,
            "duration": 5857,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6530,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 5182,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1705,
            "duration": 3083,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1722,
            "duration": 3052,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5226,
            "duration": 488,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5716,
            "duration": 24,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 5944,
            "duration": 13967,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 5957,
            "duration": 13728,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 6511,
            "duration": 5456,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11891,
            "duration": 19,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11897,
            "duration": 5,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 11998,
            "duration": 5293,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12180,
            "duration": 5020,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12186,
            "duration": 4999,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12198,
            "duration": 4980,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 17307,
            "duration": 279,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 393825,
            "duration": 15,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 9398457,
            "duration": 3937,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 9400456,
            "duration": 1906,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 9400593,
            "duration": 1650,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 9400624,
            "duration": 1594,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 9400651,
            "duration": 1556,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 9892566,
            "duration": 49,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7998,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 25,
            "duration": 3053,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1497,
            "duration": 1456,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1515,
            "duration": 1402,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3093,
            "duration": 4893,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8056,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 53,
            "duration": 3101,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1632,
            "duration": 1151,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1645,
            "duration": 1129,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3171,
            "duration": 4880,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7670,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 34,
            "duration": 2741,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1763,
            "duration": 582,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1777,
            "duration": 526,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2794,
            "duration": 4871,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5017,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 4887,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 277,
            "duration": 3536,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 282,
            "duration": 3507,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4947,
            "duration": 61,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5841,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 5676,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 363,
            "duration": 5266,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 369,
            "duration": 5249,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5716,
            "duration": 55,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7494,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 6691,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1673,
            "duration": 4999,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1763,
            "duration": 4892,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6710,
            "duration": 773,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7139,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 6979,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 564,
            "duration": 6280,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6543,
            "duration": 290,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7008,
            "duration": 113,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5517,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 69,
            "duration": 5390,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 710,
            "duration": 3627,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 717,
            "duration": 3608,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5464,
            "duration": 41,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5438,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 5317,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 659,
            "duration": 4158,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 670,
            "duration": 4137,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5351,
            "duration": 74,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3736,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 3081,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 532,
            "duration": 2419,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 542,
            "duration": 2373,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3122,
            "duration": 603,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2457,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 2170,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 359,
            "duration": 1511,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 372,
            "duration": 1477,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2201,
            "duration": 249,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4598,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 9,
            "duration": 3824,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 703,
            "duration": 2955,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 725,
            "duration": 2908,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4273,
            "duration": 296,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9293,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 9094,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6577,
            "duration": 2378,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6581,
            "duration": 2353,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9121,
            "duration": 137,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10426,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 10134,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1526,
            "duration": 8508,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1534,
            "duration": 8487,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10170,
            "duration": 238,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7188,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 44,
            "duration": 6989,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1203,
            "duration": 5779,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1212,
            "duration": 5731,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7044,
            "duration": 111,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6927,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 538,
            "duration": 6326,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6446,
            "duration": 377,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6452,
            "duration": 357,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6872,
            "duration": 44,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5631,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 4746,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1579,
            "duration": 2673,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1586,
            "duration": 2643,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4782,
            "duration": 833,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5942,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 5685,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1101,
            "duration": 3630,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1111,
            "duration": 3608,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5723,
            "duration": 204,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6345,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 6085,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1067,
            "duration": 3763,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1076,
            "duration": 3744,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6122,
            "duration": 213,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6226,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 27,
            "duration": 5886,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 826,
            "duration": 3950,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 835,
            "duration": 3927,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5921,
            "duration": 296,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5971,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 5833,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 783,
            "duration": 3916,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 794,
            "duration": 3892,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5867,
            "duration": 79,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6103,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 5873,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 602,
            "duration": 4479,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 608,
            "duration": 4461,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5905,
            "duration": 185,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3831,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 43,
            "duration": 3278,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 593,
            "duration": 2590,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 613,
            "duration": 2542,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3334,
            "duration": 463,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5506,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 5387,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2320,
            "duration": 1876,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2331,
            "duration": 1859,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5430,
            "duration": 59,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5434,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 5317,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 596,
            "duration": 3766,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 602,
            "duration": 3749,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5356,
            "duration": 67,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5083,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 4611,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 435,
            "duration": 3167,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 476,
            "duration": 3116,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4638,
            "duration": 197,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9684,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 51,
            "duration": 9549,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1561,
            "duration": 7984,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1568,
            "duration": 7968,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9607,
            "duration": 67,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8063,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 51,
            "duration": 7780,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1521,
            "duration": 4842,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1533,
            "duration": 4823,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7837,
            "duration": 190,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7807,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 7462,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1221,
            "duration": 5554,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1233,
            "duration": 5422,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7485,
            "duration": 315,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7656,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 26,
            "duration": 7502,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1369,
            "duration": 5507,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2464,
            "duration": 4394,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7547,
            "duration": 99,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4243,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 4089,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 617,
            "duration": 3378,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 637,
            "duration": 3347,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4132,
            "duration": 78,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4935,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 4832,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 430,
            "duration": 3241,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 442,
            "duration": 3218,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4855,
            "duration": 65,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 5108,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 4561,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1063,
            "duration": 3391,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1075,
            "duration": 3364,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4593,
            "duration": 491,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4953,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 25,
            "duration": 4750,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 117,
            "duration": 3430,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 128,
            "duration": 3409,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4786,
            "duration": 156,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9224,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 8542,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6655,
            "duration": 1895,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6660,
            "duration": 1879,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8591,
            "duration": 625,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 4803,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 4630,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1720,
            "duration": 1654,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1729,
            "duration": 1629,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 4650,
            "duration": 134,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9238,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 9153,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6603,
            "duration": 2302,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6614,
            "duration": 2279,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9172,
            "duration": 55,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7150,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 6844,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6487,
            "duration": 291,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6505,
            "duration": 268,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6868,
            "duration": 267,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7290,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 9,
            "duration": 6997,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6420,
            "duration": 487,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6427,
            "duration": 462,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7018,
            "duration": 254,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6881,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 35,
            "duration": 5204,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1485,
            "duration": 3646,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1492,
            "duration": 3576,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5243,
            "duration": 1607,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7921,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 7586,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1467,
            "duration": 4856,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1489,
            "duration": 4819,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7627,
            "duration": 284,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9709,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 70,
            "duration": 9377,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1039,
            "duration": 8377,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1045,
            "duration": 8366,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9456,
            "duration": 233,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7444,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 7292,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6649,
            "duration": 466,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6652,
            "duration": 447,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7313,
            "duration": 105,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7059,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 98,
            "duration": 6884,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1362,
            "duration": 4378,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1371,
            "duration": 4334,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6996,
            "duration": 42,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8009,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 7810,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1466,
            "duration": 5282,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1492,
            "duration": 5245,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7837,
            "duration": 142,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7393,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 7265,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1233,
            "duration": 4890,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1240,
            "duration": 4875,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7303,
            "duration": 72,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3175,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 43,
            "duration": 2459,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1222,
            "duration": 1190,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1228,
            "duration": 1173,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2510,
            "duration": 323,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6391,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 276,
            "duration": 5929,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1102,
            "duration": 3840,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1145,
            "duration": 3760,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6212,
            "duration": 161,
            "parent": 0
          }
        ]
      ],
      "orderTraces": [
        [
          {
            "kind": "payment",
            "at": 682123,
            "spans": [
              {
                "service": "order",
                "operation": "rabbitmq.order.paid.consume",
                "start": 0,
                "duration": 4207,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 2266,
                "duration": 1882,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 2468,
                "duration": 1563,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 2513,
                "duration": 1490,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 2553,
                "duration": 1403,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 2388989,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 936,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 13,
                "duration": 918,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 134,
                "duration": 730,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 156,
                "duration": 695,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 188,
                "duration": 653,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 4384616,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 567,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 4,
                "duration": 559,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 55,
                "duration": 452,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 62,
                "duration": 437,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 69,
                "duration": 424,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 6388038,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 609,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 7,
                "duration": 596,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 90,
                "duration": 461,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 101,
                "duration": 436,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 112,
                "duration": 418,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 8384362,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 562,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 2,
                "duration": 554,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 65,
                "duration": 449,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 71,
                "duration": 435,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 77,
                "duration": 423,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 10394584,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 866,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 6,
                "duration": 854,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 80,
                "duration": 734,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 95,
                "duration": 708,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 120,
                "duration": 676,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 12384934,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 458,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 8,
                "duration": 447,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 73,
                "duration": 340,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 82,
                "duration": 326,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 88,
                "duration": 314,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10396796,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1996,
                "parent": null,
                "error": true
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 1946,
                "parent": 0,
                "kind": "client",
                "error": true
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 48,
                "duration": 1837,
                "parent": 1,
                "kind": "server",
                "error": true
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 59,
                "duration": 1805,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 269,
                "duration": 1567,
                "parent": 3,
                "error": true
              }
            ]
          },
          {
            "kind": "release",
            "at": 12386317,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1062,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 1055,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 45,
                "duration": 949,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 49,
                "duration": 936,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 54,
                "duration": 926,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10401332,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 740,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 13,
                "duration": 722,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 118,
                "duration": 570,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 131,
                "duration": 548,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 138,
                "duration": 534,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12389949,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 593,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 586,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 49,
                "duration": 493,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 56,
                "duration": 477,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 64,
                "duration": 461,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10396221,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 572,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 563,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 127,
                "duration": 405,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 135,
                "duration": 389,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 149,
                "duration": 370,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12385891,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 423,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 416,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 68,
                "duration": 322,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 78,
                "duration": 308,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 87,
                "duration": 295,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10393936,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 644,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 630,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 82,
                "duration": 487,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 95,
                "duration": 465,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 105,
                "duration": 446,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12384345,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 586,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 572,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 61,
                "duration": 423,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 68,
                "duration": 411,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 74,
                "duration": 399,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10398802,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 808,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 794,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 90,
                "duration": 630,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 109,
                "duration": 602,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 120,
                "duration": 589,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12387381,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 708,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 700,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 58,
                "duration": 598,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 66,
                "duration": 581,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 85,
                "duration": 555,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10392963,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 968,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 931,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 127,
                "duration": 736,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 138,
                "duration": 710,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 180,
                "duration": 657,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12383716,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 627,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 617,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 80,
                "duration": 505,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 89,
                "duration": 489,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 98,
                "duration": 472,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10400515,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 815,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 805,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 95,
                "duration": 659,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 106,
                "duration": 637,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 114,
                "duration": 622,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12388874,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1072,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 1060,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 517,
                "duration": 509,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 547,
                "duration": 472,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 570,
                "duration": 447,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10395455,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 764,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 755,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 151,
                "duration": 562,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 161,
                "duration": 542,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 171,
                "duration": 524,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12385394,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 496,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 491,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 61,
                "duration": 386,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 69,
                "duration": 373,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 74,
                "duration": 362,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 10399613,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 898,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 888,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 90,
                "duration": 730,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 99,
                "duration": 710,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 109,
                "duration": 690,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 12388092,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 780,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 13,
                "duration": 762,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 106,
                "duration": 615,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 116,
                "duration": 595,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 125,
                "duration": 579,
                "parent": 3
              }
            ]
          }
        ]
      ],
      "snapshots": [
        {
          "at": 518,
          "redis": 2,
          "mysql": 2,
          "states": [
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 1172,
          "redis": 2,
          "mysql": 2,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 10419,
          "redis": 2,
          "mysql": 10,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "held"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        },
        {
          "at": 12741,
          "redis": 2,
          "mysql": 11,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        }
      ]
    },
    {
      "scenario": "rollback",
      "capturedAt": "2026-12-25T13:53:02.895Z",
      "quota": 12,
      "before": {
        "redis": 12,
        "mysql": 12
      },
      "after": {
        "redis": 1,
        "mysql": 1
      },
      "requests": [
        {
          "diner": 1,
          "sent": 0,
          "reply": 4,
          "outcome": "failed",
          "observed": 2016,
          "reservation": "released"
        },
        {
          "diner": 2,
          "sent": 4,
          "reply": 22,
          "outcome": "created",
          "observed": 2028,
          "order": 1,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 3,
          "sent": 4,
          "reply": 28,
          "outcome": "created",
          "observed": 2041,
          "order": 2,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 4,
          "sent": 4,
          "reply": 28,
          "outcome": "created",
          "observed": 2041,
          "order": 3,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 5,
          "sent": 4,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 6,
          "sent": 4,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 7,
          "sent": 4,
          "reply": 40,
          "outcome": "created",
          "observed": 2063,
          "order": 4,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 8,
          "sent": 4,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 9,
          "sent": 5,
          "reply": 54,
          "outcome": "sold_out"
        },
        {
          "diner": 10,
          "sent": 5,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 11,
          "sent": 5,
          "reply": 47,
          "outcome": "sold_out"
        },
        {
          "diner": 12,
          "sent": 5,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 13,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 14,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 15,
          "sent": 5,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 16,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 17,
          "sent": 5,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 18,
          "sent": 5,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 19,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 20,
          "sent": 5,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 21,
          "sent": 5,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 22,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 23,
          "sent": 5,
          "reply": 54,
          "outcome": "sold_out"
        },
        {
          "diner": 24,
          "sent": 5,
          "reply": 41,
          "outcome": "created",
          "observed": 2052,
          "order": 5,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 25,
          "sent": 5,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 26,
          "sent": 5,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 27,
          "sent": 5,
          "reply": 47,
          "outcome": "sold_out"
        },
        {
          "diner": 28,
          "sent": 5,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 29,
          "sent": 5,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 30,
          "sent": 5,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 31,
          "sent": 5,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 32,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 33,
          "sent": 5,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 34,
          "sent": 5,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 35,
          "sent": 5,
          "reply": 41,
          "outcome": "created",
          "observed": 2063,
          "order": 6,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 36,
          "sent": 5,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 37,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 38,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 39,
          "sent": 5,
          "reply": 37,
          "outcome": "created",
          "observed": 2063,
          "order": 7,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 40,
          "sent": 5,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 41,
          "sent": 5,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 42,
          "sent": 5,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 43,
          "sent": 5,
          "reply": 43,
          "outcome": "sold_out"
        },
        {
          "diner": 44,
          "sent": 5,
          "reply": 43,
          "outcome": "created",
          "observed": 2063,
          "order": 8,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 45,
          "sent": 5,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 46,
          "sent": 6,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 47,
          "sent": 6,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 48,
          "sent": 6,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 49,
          "sent": 6,
          "reply": 37,
          "outcome": "created",
          "observed": 2052,
          "order": 9,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 50,
          "sent": 6,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 51,
          "sent": 6,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 52,
          "sent": 6,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 53,
          "sent": 6,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 54,
          "sent": 6,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 55,
          "sent": 6,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 56,
          "sent": 6,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 57,
          "sent": 7,
          "reply": 47,
          "outcome": "sold_out"
        },
        {
          "diner": 58,
          "sent": 7,
          "reply": 47,
          "outcome": "sold_out"
        },
        {
          "diner": 59,
          "sent": 7,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 60,
          "sent": 7,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 61,
          "sent": 7,
          "reply": 53,
          "outcome": "sold_out"
        },
        {
          "diner": 62,
          "sent": 7,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 63,
          "sent": 7,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 64,
          "sent": 7,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 65,
          "sent": 7,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 66,
          "sent": 7,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 67,
          "sent": 7,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 68,
          "sent": 7,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 69,
          "sent": 7,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 70,
          "sent": 7,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 71,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 72,
          "sent": 8,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 73,
          "sent": 8,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 74,
          "sent": 8,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 75,
          "sent": 8,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 76,
          "sent": 8,
          "reply": 41,
          "outcome": "created",
          "observed": 2063,
          "order": 10,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 77,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 78,
          "sent": 8,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 79,
          "sent": 8,
          "reply": 41,
          "outcome": "created",
          "observed": 2052,
          "order": 11,
          "units": 1,
          "payment": "pending",
          "reservation": "held"
        },
        {
          "diner": 80,
          "sent": 8,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 81,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 82,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 83,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 84,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 85,
          "sent": 8,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 86,
          "sent": 8,
          "reply": 48,
          "outcome": "sold_out"
        },
        {
          "diner": 87,
          "sent": 8,
          "reply": 42,
          "outcome": "sold_out"
        },
        {
          "diner": 88,
          "sent": 8,
          "reply": 51,
          "outcome": "sold_out"
        },
        {
          "diner": 89,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 90,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 91,
          "sent": 8,
          "reply": 44,
          "outcome": "sold_out"
        },
        {
          "diner": 92,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 93,
          "sent": 8,
          "reply": 45,
          "outcome": "sold_out"
        },
        {
          "diner": 94,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        },
        {
          "diner": 95,
          "sent": 8,
          "reply": 53,
          "outcome": "sold_out"
        },
        {
          "diner": 96,
          "sent": 8,
          "reply": 53,
          "outcome": "sold_out"
        },
        {
          "diner": 97,
          "sent": 8,
          "reply": 49,
          "outcome": "sold_out"
        },
        {
          "diner": 98,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 99,
          "sent": 8,
          "reply": 52,
          "outcome": "sold_out"
        },
        {
          "diner": 100,
          "sent": 8,
          "reply": 55,
          "outcome": "sold_out"
        }
      ],
      "timeout": 9000,
      "rollback": {
        "exhausted": 0,
        "exhaustedAt": 128,
        "markerRemoved": true
      },
      "release": {
        "order": 2,
        "cancelFailed": true,
        "retryFailed": true,
        "unblockedAt": 12284
      },
      "traces": [
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2633,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 54,
            "duration": 948,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 324,
            "duration": 595,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 358,
            "duration": 509,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1025,
            "duration": 1388,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 2423,
            "duration": 59,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 3072,
            "duration": 2007522,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 3094,
            "duration": 2007014,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 3275,
            "duration": 489,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 3516,
            "duration": 145,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 3581,
            "duration": 26,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 3780,
            "duration": 2003308,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 3911,
            "duration": 2003028,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 3936,
            "duration": 2002935,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 3975,
            "duration": 2002881,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2007111,
            "duration": 617,
            "parent": 7,
            "error": true
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 2008325,
            "duration": 1745,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 2008484,
            "duration": 1479,
            "parent": 16,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 2008515,
            "duration": 1418,
            "parent": 17
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 2008550,
            "duration": 1369,
            "parent": 18
          },
          {
            "service": "order",
            "operation": "redis.flash.rollback",
            "start": 2010177,
            "duration": 273,
            "parent": 6
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8621,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 53,
            "duration": 3131,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 593,
            "duration": 2505,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 667,
            "duration": 2409,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 3213,
            "duration": 2929,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6280,
            "duration": 346,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 8290,
            "duration": 2004649,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 8310,
            "duration": 2004485,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 9176,
            "duration": 634,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 9366,
            "duration": 399,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 9483,
            "duration": 45,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9821,
            "duration": 2001285,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 9884,
            "duration": 2001174,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 9898,
            "duration": 2001153,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 9921,
            "duration": 2001127,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2011119,
            "duration": 428,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2505897,
            "duration": 65,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11509097,
            "duration": 988,
            "parent": 7
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10253,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 35,
            "duration": 6603,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 717,
            "duration": 5772,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 738,
            "duration": 5715,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6660,
            "duration": 1667,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8331,
            "duration": 10,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 11950,
            "duration": 2007909,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 12027,
            "duration": 2007735,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 12151,
            "duration": 443,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12534,
            "duration": 18,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12542,
            "duration": 3,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12608,
            "duration": 2006522,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12929,
            "duration": 2006111,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12937,
            "duration": 2006091,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12946,
            "duration": 2006076,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2019143,
            "duration": 180,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2511932,
            "duration": 31,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11514721,
            "duration": 3532,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11517032,
            "duration": 1150,
            "parent": 17,
            "kind": "client",
            "error": true
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11517167,
            "duration": 950,
            "parent": 18,
            "kind": "server",
            "error": true
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11517190,
            "duration": 895,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11517208,
            "duration": 827,
            "parent": 20,
            "error": true
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 12006232,
            "duration": 29,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10319,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 79,
            "duration": 7383,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 692,
            "duration": 6568,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 727,
            "duration": 6522,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7472,
            "duration": 1034,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 8512,
            "duration": 33,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 12204,
            "duration": 2007897,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 12224,
            "duration": 2007773,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 12457,
            "duration": 406,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12699,
            "duration": 53,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12720,
            "duration": 12,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12869,
            "duration": 2006173,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12903,
            "duration": 2006021,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12910,
            "duration": 2005993,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12923,
            "duration": 2005968,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2019060,
            "duration": 393,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2509050,
            "duration": 42,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11513167,
            "duration": 2781,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11514342,
            "duration": 1571,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11514575,
            "duration": 1245,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11514612,
            "duration": 1186,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11514636,
            "duration": 1145,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 12005212,
            "duration": 34,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9760,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 9640,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 617,
            "duration": 8597,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 619,
            "duration": 8576,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9662,
            "duration": 77,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7791,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 7350,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 707,
            "duration": 6259,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 718,
            "duration": 6237,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7366,
            "duration": 417,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 3149,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 2723,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 805,
            "duration": 1493,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 813,
            "duration": 1454,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2759,
            "duration": 222,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 2985,
            "duration": 82,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 3632,
            "duration": 2015152,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 3640,
            "duration": 2014982,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 4540,
            "duration": 5221,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 8585,
            "duration": 11,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 8591,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 9775,
            "duration": 2007924,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 10192,
            "duration": 2007359,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 10200,
            "duration": 2007326,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 10210,
            "duration": 2007306,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2017715,
            "duration": 339,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2501949,
            "duration": 27,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11503485,
            "duration": 2035,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11504558,
            "duration": 942,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11504669,
            "duration": 778,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11504690,
            "duration": 746,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11504707,
            "duration": 720,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11988803,
            "duration": 23,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9795,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 25,
            "duration": 9489,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 551,
            "duration": 8119,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 556,
            "duration": 8099,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9522,
            "duration": 250,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21377,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 30,
            "duration": 16509,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 862,
            "duration": 13773,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 878,
            "duration": 13747,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 16571,
            "duration": 4766,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7412,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 7048,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 594,
            "duration": 5842,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 603,
            "duration": 5823,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7068,
            "duration": 335,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9955,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 8747,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 622,
            "duration": 7090,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 631,
            "duration": 7071,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8766,
            "duration": 1180,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7415,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 7022,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 634,
            "duration": 5821,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 645,
            "duration": 5795,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7037,
            "duration": 372,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9416,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 9124,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6075,
            "duration": 2898,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6080,
            "duration": 2884,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9141,
            "duration": 270,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11349,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 507,
            "duration": 9661,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1353,
            "duration": 7758,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1405,
            "duration": 7696,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10173,
            "duration": 1170,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16497,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 42,
            "duration": 12082,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6863,
            "duration": 5013,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6867,
            "duration": 5003,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12136,
            "duration": 4349,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9200,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 527,
            "duration": 8391,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6289,
            "duration": 2293,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6298,
            "duration": 2277,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8926,
            "duration": 264,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16304,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 14214,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6454,
            "duration": 7595,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6459,
            "duration": 7570,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14233,
            "duration": 2046,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 17829,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 821,
            "duration": 13089,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 8221,
            "duration": 5337,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 8225,
            "duration": 5323,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 13918,
            "duration": 3876,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14144,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 32,
            "duration": 12825,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1684,
            "duration": 10270,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1692,
            "duration": 10256,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12878,
            "duration": 1253,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 18986,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 16007,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1103,
            "duration": 14552,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1107,
            "duration": 14536,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 16034,
            "duration": 2936,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14237,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 62,
            "duration": 13798,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 927,
            "duration": 12838,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 942,
            "duration": 12756,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 13867,
            "duration": 362,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15562,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 15013,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2870,
            "duration": 11042,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2873,
            "duration": 11031,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 15037,
            "duration": 498,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 22924,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 27,
            "duration": 18898,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1988,
            "duration": 16452,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1991,
            "duration": 16441,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18934,
            "duration": 3981,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7317,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 38,
            "duration": 6870,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2126,
            "duration": 4485,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2130,
            "duration": 4460,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6930,
            "duration": 206,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 7141,
            "duration": 44,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7837,
            "duration": 2010994,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7840,
            "duration": 2010933,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 11674,
            "duration": 1684,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12187,
            "duration": 31,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12198,
            "duration": 8,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 13374,
            "duration": 2004598,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14306,
            "duration": 2003612,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 14316,
            "duration": 2003592,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 14330,
            "duration": 2003573,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2017979,
            "duration": 112,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2499861,
            "duration": 28,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11502640,
            "duration": 1820,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11503455,
            "duration": 969,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11503505,
            "duration": 850,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11503516,
            "duration": 825,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11503526,
            "duration": 802,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11992163,
            "duration": 15,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21038,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 31,
            "duration": 17150,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11037,
            "duration": 5692,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 11075,
            "duration": 5646,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 17186,
            "duration": 3824,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13390,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 36,
            "duration": 10420,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6315,
            "duration": 4020,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6319,
            "duration": 4010,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10464,
            "duration": 2910,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10080,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 9137,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 942,
            "duration": 7142,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 950,
            "duration": 7127,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9157,
            "duration": 913,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7667,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 8,
            "duration": 7292,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 744,
            "duration": 5786,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 758,
            "duration": 5761,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7306,
            "duration": 353,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10417,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 10209,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 659,
            "duration": 9265,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 676,
            "duration": 9242,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10228,
            "duration": 182,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7305,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 6956,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 678,
            "duration": 5719,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 689,
            "duration": 5700,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6982,
            "duration": 316,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7533,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 7100,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 587,
            "duration": 5956,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 597,
            "duration": 5939,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7118,
            "duration": 407,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10765,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 38,
            "duration": 9787,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 711,
            "duration": 8051,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 723,
            "duration": 8034,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9829,
            "duration": 926,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15694,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 11,
            "duration": 12643,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 660,
            "duration": 10429,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 673,
            "duration": 10408,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12660,
            "duration": 2736,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10984,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7,
            "duration": 10783,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 711,
            "duration": 9877,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 783,
            "duration": 9797,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10814,
            "duration": 146,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6426,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 31,
            "duration": 5865,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 617,
            "duration": 5210,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 619,
            "duration": 5193,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5911,
            "duration": 46,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 5962,
            "duration": 20,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 6542,
            "duration": 2016054,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 6552,
            "duration": 2015978,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 9938,
            "duration": 2466,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11269,
            "duration": 21,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11280,
            "duration": 5,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12412,
            "duration": 2008709,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13094,
            "duration": 2007971,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13098,
            "duration": 2007959,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13103,
            "duration": 2007951,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2021130,
            "duration": 284,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2509762,
            "duration": 35,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11511164,
            "duration": 3099,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11512532,
            "duration": 1710,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11512660,
            "duration": 1521,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11512681,
            "duration": 1493,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11512704,
            "duration": 1463,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11996459,
            "duration": 35,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10583,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 10411,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 880,
            "duration": 9121,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 892,
            "duration": 9100,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10428,
            "duration": 143,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10012,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 9188,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 764,
            "duration": 7301,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 773,
            "duration": 7285,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9211,
            "duration": 793,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10075,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 9,
            "duration": 9149,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 932,
            "duration": 7181,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 938,
            "duration": 7168,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9162,
            "duration": 905,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 2731,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 1624,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 352,
            "duration": 1106,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 364,
            "duration": 1064,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 1923,
            "duration": 436,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 2369,
            "duration": 58,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 3027,
            "duration": 2019204,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 3037,
            "duration": 2019107,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 4498,
            "duration": 7978,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11831,
            "duration": 14,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11837,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12488,
            "duration": 2008749,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 13247,
            "duration": 2007890,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 13259,
            "duration": 2007870,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 13264,
            "duration": 2007860,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2021259,
            "duration": 215,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2508736,
            "duration": 13,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11511460,
            "duration": 2666,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11512787,
            "duration": 1303,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11512906,
            "duration": 1126,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11512941,
            "duration": 1072,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11512953,
            "duration": 1045,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11997928,
            "duration": 46,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 8835,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 7422,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 569,
            "duration": 6678,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 573,
            "duration": 6656,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7445,
            "duration": 1371,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13148,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 130,
            "duration": 12002,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 645,
            "duration": 10449,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 647,
            "duration": 10439,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12137,
            "duration": 1000,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 18641,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 15580,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 653,
            "duration": 13566,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 687,
            "duration": 13513,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 15599,
            "duration": 3022,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7431,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 6489,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 836,
            "duration": 5510,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 839,
            "duration": 5472,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6509,
            "duration": 911,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6894,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 5904,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 564,
            "duration": 5248,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 567,
            "duration": 5239,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5945,
            "duration": 262,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6213,
            "duration": 21,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7325,
            "duration": 2014211,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7332,
            "duration": 2014102,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 8727,
            "duration": 3774,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 11327,
            "duration": 14,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 11334,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 12509,
            "duration": 2008047,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 12930,
            "duration": 2007581,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 12935,
            "duration": 2007555,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 12941,
            "duration": 2007540,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2020564,
            "duration": 281,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2506845,
            "duration": 16,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11509082,
            "duration": 1520,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11509820,
            "duration": 764,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11509883,
            "duration": 639,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11509892,
            "duration": 619,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11509901,
            "duration": 602,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11994455,
            "duration": 53,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15596,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 15464,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2076,
            "duration": 13359,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2088,
            "duration": 13341,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 15489,
            "duration": 102,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20458,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 39,
            "duration": 17393,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2306,
            "duration": 13918,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2310,
            "duration": 13902,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 17438,
            "duration": 2990,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15542,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 173,
            "duration": 14505,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2725,
            "duration": 10837,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2727,
            "duration": 10829,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14686,
            "duration": 848,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12964,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 28,
            "duration": 10995,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2915,
            "duration": 8057,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2918,
            "duration": 8038,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11030,
            "duration": 1928,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6927,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 69,
            "duration": 2077,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 855,
            "duration": 338,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 881,
            "duration": 295,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 2186,
            "duration": 943,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 3138,
            "duration": 2029,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 5675,
            "duration": 2013913,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 5684,
            "duration": 2013788,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 7977,
            "duration": 7619,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 14436,
            "duration": 11,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 14440,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 15602,
            "duration": 2002344,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 15810,
            "duration": 2002021,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 15830,
            "duration": 2001978,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 15884,
            "duration": 2001912,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2017977,
            "duration": 346,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2498696,
            "duration": 42,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11502189,
            "duration": 2128,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11503370,
            "duration": 917,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11503471,
            "duration": 784,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11503483,
            "duration": 760,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11503492,
            "duration": 743,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11991469,
            "duration": 27,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13514,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 12547,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1046,
            "duration": 10409,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1052,
            "duration": 10397,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12566,
            "duration": 936,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10935,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 29,
            "duration": 9061,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1351,
            "duration": 7559,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1361,
            "duration": 7538,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9097,
            "duration": 1818,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14374,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 14285,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1070,
            "duration": 12938,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1074,
            "duration": 12930,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14307,
            "duration": 58,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9420,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 7963,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1135,
            "duration": 6413,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1140,
            "duration": 6381,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7982,
            "duration": 1424,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10909,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 284,
            "duration": 6348,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1302,
            "duration": 5174,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1305,
            "duration": 5164,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6749,
            "duration": 4156,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16089,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 314,
            "duration": 11770,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6000,
            "duration": 5538,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6007,
            "duration": 5524,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12088,
            "duration": 3993,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15949,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 27,
            "duration": 12143,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6257,
            "duration": 5072,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6260,
            "duration": 5061,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12185,
            "duration": 3738,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10259,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2756,
            "duration": 7364,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7737,
            "duration": 2084,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7742,
            "duration": 2074,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10126,
            "duration": 108,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10707,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 10308,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7852,
            "duration": 2383,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7855,
            "duration": 2372,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10337,
            "duration": 354,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11065,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 18,
            "duration": 10783,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7885,
            "duration": 2605,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7893,
            "duration": 2592,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10804,
            "duration": 253,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10506,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 10128,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 451,
            "duration": 9596,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 461,
            "duration": 9578,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10148,
            "duration": 347,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14620,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 21,
            "duration": 14130,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7004,
            "duration": 6358,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7009,
            "duration": 6344,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14162,
            "duration": 443,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 17209,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 690,
            "duration": 12189,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7665,
            "duration": 4473,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7670,
            "duration": 4459,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12887,
            "duration": 4287,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16251,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 28,
            "duration": 13779,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6387,
            "duration": 6647,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6391,
            "duration": 6633,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 13819,
            "duration": 2423,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7867,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 7453,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 787,
            "duration": 5941,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 795,
            "duration": 5922,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 7476,
            "duration": 386,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9289,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 9001,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6390,
            "duration": 2437,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6397,
            "duration": 2394,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9024,
            "duration": 261,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15359,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 12218,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7869,
            "duration": 3250,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7874,
            "duration": 3237,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12259,
            "duration": 3039,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16505,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 12200,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6569,
            "duration": 5054,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6577,
            "duration": 5038,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12219,
            "duration": 4240,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9930,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 287,
            "duration": 6130,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 566,
            "duration": 5512,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 572,
            "duration": 5464,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6422,
            "duration": 3497,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15981,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 351,
            "duration": 13515,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 5987,
            "duration": 7818,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 5991,
            "duration": 7809,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 13874,
            "duration": 2090,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13706,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 10879,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6513,
            "duration": 3314,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6518,
            "duration": 3304,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10917,
            "duration": 2653,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16464,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 12531,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6581,
            "duration": 5443,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6587,
            "duration": 5430,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12550,
            "duration": 3902,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12014,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 11706,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1948,
            "duration": 9615,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1953,
            "duration": 9600,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11729,
            "duration": 272,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 11214,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 9275,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2064,
            "duration": 7158,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2071,
            "duration": 7127,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9295,
            "duration": 1913,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12033,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 11616,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2042,
            "duration": 8954,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2046,
            "duration": 8937,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11639,
            "duration": 381,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12249,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 11827,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1914,
            "duration": 9085,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1916,
            "duration": 9071,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11844,
            "duration": 398,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7216,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 13,
            "duration": 5707,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2080,
            "duration": 3283,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2083,
            "duration": 3261,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5732,
            "duration": 563,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 6317,
            "duration": 93,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7603,
            "duration": 2013565,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7621,
            "duration": 2013492,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 8209,
            "duration": 6053,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 13089,
            "duration": 12,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 13094,
            "duration": 2,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 14271,
            "duration": 2005551,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14711,
            "duration": 2005064,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 14716,
            "duration": 2005051,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 14727,
            "duration": 2005037,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2019826,
            "duration": 115,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2504119,
            "duration": 33,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11508078,
            "duration": 2307,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11509080,
            "duration": 1289,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11509201,
            "duration": 1124,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11509214,
            "duration": 1103,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11509230,
            "duration": 1082,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11993993,
            "duration": 25,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13802,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 10,
            "duration": 10806,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6391,
            "duration": 4309,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6396,
            "duration": 4267,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10821,
            "duration": 2662,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 6284,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 23,
            "duration": 5007,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 191,
            "duration": 4780,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 229,
            "duration": 4718,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 5034,
            "duration": 1241,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 7857,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 6950,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2094,
            "duration": 4487,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2098,
            "duration": 4471,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 6980,
            "duration": 183,
            "parent": 0
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.publish",
            "start": 7170,
            "duration": 148,
            "parent": 0,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.flash.order.created.consume",
            "start": 7922,
            "duration": 2012090,
            "parent": 5
          },
          {
            "service": "order",
            "operation": "order.flash.intake",
            "start": 7926,
            "duration": 2011997,
            "parent": 6
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetItems",
            "start": 11296,
            "duration": 2458,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetItems",
            "start": 12640,
            "duration": 25,
            "parent": 8,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetItems",
            "start": 12654,
            "duration": 5,
            "parent": 9
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Reserve",
            "start": 13763,
            "duration": 2005617,
            "parent": 7,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Reserve",
            "start": 14460,
            "duration": 2004870,
            "parent": 11,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Reserve",
            "start": 14465,
            "duration": 2004859,
            "parent": 12
          },
          {
            "service": "stock",
            "operation": "mysql.stock.reserve",
            "start": 14472,
            "duration": 2004849,
            "parent": 13
          },
          {
            "service": "order",
            "operation": "mongodb.orders.insert",
            "start": 2019386,
            "duration": 168,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.created.publish",
            "start": 2501383,
            "duration": 19,
            "parent": 7,
            "kind": "producer"
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.payment.timeout.consume",
            "start": 11502632,
            "duration": 2334,
            "parent": 7
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/Release",
            "start": 11503470,
            "duration": 1476,
            "parent": 17,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/Release",
            "start": 11503562,
            "duration": 1326,
            "parent": 18,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.Release",
            "start": 11503576,
            "duration": 1302,
            "parent": 19
          },
          {
            "service": "stock",
            "operation": "mysql.stock.release",
            "start": 11503587,
            "duration": 1283,
            "parent": 20
          },
          {
            "service": "order",
            "operation": "rabbitmq.order.cancelled.publish",
            "start": 11991446,
            "duration": 27,
            "parent": 17,
            "kind": "producer"
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 10711,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 9776,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 700,
            "duration": 7974,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 725,
            "duration": 7944,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 9801,
            "duration": 691,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 13779,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 10941,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6559,
            "duration": 4256,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6564,
            "duration": 4242,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 10960,
            "duration": 2799,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 20782,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 17929,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2476,
            "duration": 14438,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2478,
            "duration": 14427,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 17958,
            "duration": 2808,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23267,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 12,
            "duration": 19994,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 1981,
            "duration": 14461,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 1984,
            "duration": 14452,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20014,
            "duration": 3205,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21059,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 18277,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2559,
            "duration": 14598,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2562,
            "duration": 14587,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18306,
            "duration": 2734,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12598,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 12161,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2193,
            "duration": 9538,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2195,
            "duration": 9521,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12180,
            "duration": 412,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16038,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 19,
            "duration": 15845,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2828,
            "duration": 12570,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2831,
            "duration": 12546,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 15870,
            "duration": 156,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9749,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 8805,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2636,
            "duration": 5768,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2638,
            "duration": 5717,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8825,
            "duration": 912,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 15579,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 50,
            "duration": 14154,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 921,
            "duration": 13211,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 926,
            "duration": 13183,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14208,
            "duration": 164,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 24345,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 20507,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2910,
            "duration": 14388,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2913,
            "duration": 14375,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 20542,
            "duration": 3793,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 23929,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 22,
            "duration": 19752,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2869,
            "duration": 13965,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2871,
            "duration": 13950,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 19785,
            "duration": 4133,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12616,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 33,
            "duration": 12157,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2930,
            "duration": 9079,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2934,
            "duration": 9056,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12201,
            "duration": 406,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 21312,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 24,
            "duration": 18390,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2757,
            "duration": 14602,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2760,
            "duration": 14586,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 18420,
            "duration": 2820,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 12616,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 17,
            "duration": 12292,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 2340,
            "duration": 9038,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 2344,
            "duration": 9007,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 12313,
            "duration": 287,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 16946,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 14,
            "duration": 14953,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7405,
            "duration": 7414,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7411,
            "duration": 7399,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14975,
            "duration": 1906,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14774,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 38,
            "duration": 14409,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7375,
            "duration": 6549,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7380,
            "duration": 6535,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14464,
            "duration": 298,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14998,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 16,
            "duration": 14264,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7229,
            "duration": 6348,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7233,
            "duration": 6336,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14291,
            "duration": 696,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 9907,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 15,
            "duration": 8170,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 6324,
            "duration": 787,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 6346,
            "duration": 761,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 8191,
            "duration": 1712,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14818,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 34,
            "duration": 14441,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7333,
            "duration": 6388,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7339,
            "duration": 6372,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14485,
            "duration": 320,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 14230,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 20,
            "duration": 11339,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7396,
            "duration": 3788,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7401,
            "duration": 3775,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 11365,
            "duration": 2814,
            "parent": 0
          }
        ],
        [
          {
            "service": "order",
            "operation": "POST /flash-sale/activities/:activity_id/orders",
            "start": 0,
            "duration": 17203,
            "parent": null,
            "kind": "server"
          },
          {
            "service": "order",
            "operation": "stockpb.StockService/GetActivity",
            "start": 533,
            "duration": 14238,
            "parent": 0,
            "kind": "client"
          },
          {
            "service": "stock",
            "operation": "stockpb.StockService/GetActivity",
            "start": 7493,
            "duration": 6676,
            "parent": 1,
            "kind": "server"
          },
          {
            "service": "stock",
            "operation": "grpc.GetActivity",
            "start": 7498,
            "duration": 6661,
            "parent": 2
          },
          {
            "service": "order",
            "operation": "redis.flash.reserve",
            "start": 14801,
            "duration": 2384,
            "parent": 0
          }
        ]
      ],
      "orderTraces": [
        [
          {
            "kind": "payment",
            "at": 3239481,
            "spans": [
              {
                "service": "order",
                "operation": "rabbitmq.order.paid.consume",
                "start": 0,
                "duration": 3838,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 1940,
                "duration": 1843,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 2229,
                "duration": 1455,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 2273,
                "duration": 1389,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 2310,
                "duration": 1325,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 4030160,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 503,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 2,
                "duration": 498,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 78,
                "duration": 395,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 86,
                "duration": 382,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 94,
                "duration": 368,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 6030016,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 513,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 3,
                "duration": 508,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 50,
                "duration": 425,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 56,
                "duration": 414,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 62,
                "duration": 403,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 8032327,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 466,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 3,
                "duration": 460,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 53,
                "duration": 382,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 60,
                "duration": 370,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 69,
                "duration": 356,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 10032463,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 593,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 3,
                "duration": 584,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 57,
                "duration": 494,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 67,
                "duration": 479,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 76,
                "duration": 463,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 12034282,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 570,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 4,
                "duration": 563,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 60,
                "duration": 467,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 68,
                "duration": 449,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 74,
                "duration": 436,
                "parent": 3
              }
            ]
          },
          {
            "kind": "confirm",
            "at": 14034847,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.confirm",
                "start": 0,
                "duration": 815,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Confirm",
                "start": 6,
                "duration": 805,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Confirm",
                "start": 78,
                "duration": 658,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Confirm",
                "start": 89,
                "duration": 624,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.confirm",
                "start": 99,
                "duration": 594,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12034854,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1062,
                "parent": null,
                "error": true
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 1005,
                "parent": 0,
                "kind": "client",
                "error": true
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 59,
                "duration": 886,
                "parent": 1,
                "kind": "server",
                "error": true
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 69,
                "duration": 846,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 79,
                "duration": 801,
                "parent": 3,
                "error": true
              }
            ]
          },
          {
            "kind": "release",
            "at": 14035664,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1256,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 1244,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 138,
                "duration": 1044,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 156,
                "duration": 1009,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 175,
                "duration": 979,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12035935,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 760,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 747,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 89,
                "duration": 600,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 102,
                "duration": 559,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 111,
                "duration": 517,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14036924,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 838,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 41,
                "duration": 792,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 142,
                "duration": 644,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 154,
                "duration": 623,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 166,
                "duration": 607,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12040994,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 691,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 680,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 99,
                "duration": 544,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 112,
                "duration": 516,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 127,
                "duration": 498,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14042497,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 967,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 9,
                "duration": 950,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 294,
                "duration": 564,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 311,
                "duration": 535,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 323,
                "duration": 514,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12036698,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 706,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 692,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 122,
                "duration": 454,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 130,
                "duration": 438,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 139,
                "duration": 423,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14037763,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 742,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 730,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 55,
                "duration": 617,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 64,
                "duration": 598,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 71,
                "duration": 584,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12038976,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1127,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 1087,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 142,
                "duration": 838,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 187,
                "duration": 782,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 234,
                "duration": 727,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14040271,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 772,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 751,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 100,
                "duration": 568,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 107,
                "duration": 556,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 114,
                "duration": 505,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12037407,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 586,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 576,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 73,
                "duration": 470,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 78,
                "duration": 457,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 84,
                "duration": 445,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14038509,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1061,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 1048,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 82,
                "duration": 891,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 91,
                "duration": 839,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 100,
                "duration": 820,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12041688,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 627,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 4,
                "duration": 618,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 63,
                "duration": 512,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 70,
                "duration": 444,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 76,
                "duration": 427,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14043468,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1028,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 7,
                "duration": 1002,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 97,
                "duration": 768,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 109,
                "duration": 728,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 120,
                "duration": 699,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12042317,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 688,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 679,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 89,
                "duration": 503,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 111,
                "duration": 471,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 125,
                "duration": 450,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14044503,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 982,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 10,
                "duration": 959,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 177,
                "duration": 666,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 203,
                "duration": 626,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 237,
                "duration": 583,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12040110,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 881,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 13,
                "duration": 861,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 162,
                "duration": 650,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 185,
                "duration": 613,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 203,
                "duration": 586,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14041045,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 1448,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 6,
                "duration": 1429,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 135,
                "duration": 1231,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 162,
                "duration": 1116,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 183,
                "duration": 1066,
                "parent": 3
              }
            ]
          }
        ],
        [
          {
            "kind": "release",
            "at": 12037994,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 979,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 3,
                "duration": 971,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 83,
                "duration": 812,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 94,
                "duration": 792,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 102,
                "duration": 775,
                "parent": 3
              }
            ]
          },
          {
            "kind": "release",
            "at": 14039573,
            "spans": [
              {
                "service": "order",
                "operation": "order.reconcile.release",
                "start": 0,
                "duration": 695,
                "parent": null
              },
              {
                "service": "order",
                "operation": "stockpb.StockService/Release",
                "start": 5,
                "duration": 685,
                "parent": 0,
                "kind": "client"
              },
              {
                "service": "stock",
                "operation": "stockpb.StockService/Release",
                "start": 86,
                "duration": 551,
                "parent": 1,
                "kind": "server"
              },
              {
                "service": "stock",
                "operation": "grpc.Release",
                "start": 97,
                "duration": 532,
                "parent": 2
              },
              {
                "service": "stock",
                "operation": "mysql.stock.release",
                "start": 106,
                "duration": 519,
                "parent": 3
              }
            ]
          }
        ]
      ],
      "snapshots": [
        {
          "at": 3068,
          "redis": 1,
          "mysql": 1,
          "states": [
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 3831,
          "redis": 1,
          "mysql": 1,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ],
            [
              "pending",
              "held"
            ]
          ]
        },
        {
          "at": 12098,
          "redis": 1,
          "mysql": 10,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "held"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        },
        {
          "at": 14470,
          "redis": 1,
          "mysql": 11,
          "states": [
            [
              "paid",
              "confirmed"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ],
            [
              "cancelled",
              "released"
            ]
          ]
        }
      ]
    }
  ]
};

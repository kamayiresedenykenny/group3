// swagger.js
// Build a swagger spec without hard-failing when swagger-jsdoc isn't installed.
import swaggerJSDoc from "swagger-jsdoc";

const baseSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Industrial Attachment Finder API',
    version: '1.0.0',
    description: 'Backend API for Industrial Attachment Finder System'
  },

  servers: [{ url: 'http://localhost:3000' }],

  // ✅ GLOBAL SECURITY
  security: [{ bearerAuth: [] }],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },

    // ✅ SCHEMAS (DATA MODELS)
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          name: { type: 'string', example: 'Arsene' },
          email: { type: 'string', example: 'test@example.com' },
          role: {
            type: 'string',
            enum: ['admin', 'student', 'company'],
            example: 'student'
          }
        }
      },

      RegisterInput: {
        type: 'object',
        required: ['name', 'email', 'password', 'role'],
        properties: {
          name: { type: 'string', example: 'Arsene' },
          email: { type: 'string', example: 'test@example.com' },
          password: { type: 'string', example: '123456' },
          role: {
            type: 'string',
            enum: ['admin', 'student', 'company'],
            example: 'student'
          }
        }
      },

      LoginInput: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', example: 'test@example.com' },
          password: { type: 'string', example: '123456' }
        }
      },

      AuthResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          token: { type: 'string', example: 'jwt_token_here' },
          user: { $ref: '#/components/schemas/User' }
        }
      },

      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          error: {
            type: 'object',
            properties: {
              message: { type: 'string', example: 'Error message' }
            }
          }
        }
      }
    }
  },

  tags: [
    { name: 'Auth' },
    { name: 'Student' },
    { name: 'Schools' },
    { name: 'Companies' },
    { name: 'Internships' },
    { name: 'Applications' },
    { name: 'Admin' },
    { name: 'Health' }
  ],

  paths: {
    // ✅ HEALTH
    '/health': {
      get: {
        tags: ['Health'],
        summary: 'Healthcheck',
        security: [], // no auth
        responses: {
          200: { description: 'OK' }
        }
      }
    },

    // ✅ REGISTER
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register user (admin/student/company)',
        security: [], // no auth
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/RegisterInput' }
            }
          }
        },
        responses: {
          201: {
            description: 'Registered',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' }
              }
            }
          },
          409: { description: 'Email exists' },
          400: {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },

    // ✅ LOGIN
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login and get JWT',
        security: [], // no auth
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginInput' }
            }
          }
        },
        responses: {
          200: {
            description: 'OK',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AuthResponse' }
              }
            }
          },
          401: { description: 'Invalid credentials' },
          400: {
            description: 'Bad request',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' }
              }
            }
          }
        }
      }
    },

    // ✅ CURRENT USER
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Get current user',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Current user',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/User' }
              }
            }
          },
          401: { description: 'Unauthorized' }
        }
      }
    },

    // PLACEHOLDERS
    '/api/students/profile': {
      get: {
        tags: ['Student'],
        summary: 'Get student profile (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    },

    '/api/schools/': {
      get: {
        tags: ['Schools'],
        summary: 'List schools (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    },

    '/api/companies/': {
      get: {
        tags: ['Companies'],
        summary: 'Company landing endpoint (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    },

    '/api/internships/': {
      get: {
        tags: ['Internships'],
        summary: 'List internships (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    },

    '/api/applications/': {
      get: {
        tags: ['Applications'],
        summary: 'List applications (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    },

    '/api/admin/': {
      get: {
        tags: ['Admin'],
        summary: 'Admin landing endpoint (placeholder)',
        responses: { 501: { description: 'Not implemented' } }
      }
    }
  }
};

 const options = {
  definition: baseSpec,
  apis: ['./backend/routes/*.js', './backend/controllers/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
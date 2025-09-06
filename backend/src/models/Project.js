const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

class Project {
  static async create(projectData) {
    const {
      name,
      description,
      status = 'planning',
      priority = 'medium',
      startDate,
      endDate,
      clientId,
      teamIds = [],
      budget = 0,
      progress = 0
    } = projectData;
    
    const project = await prisma.project.create({
      data: {
        name,
        description,
        status,
        priority,
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
        budget,
        spent: 0,
        progress,
        clientId,
        createdAt: new Date(),
        updatedAt: new Date(),
        team: {
          connect: teamIds.map(id => ({ id }))
        }
      },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        team: {
          select: {
            id: true,
            name: true,
            role: true,
            avatar: true
          }
        }
      }
    });
    
    return project;
  }
  
  static async findById(id) {
    return await prisma.project.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        team: {
          select: {
            id: true,
            name: true,
            role: true,
            avatar: true
          }
        },
        tasks: {
          include: {
            assignee: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          }
        }
      }
    });
  }
  
  static async findAll(filters = {}) {
    const { status, priority, clientId, teamId, page = 1, limit = 10 } = filters;
    
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (clientId) where.clientId = clientId;
    if (teamId) where.team = { some: { id: teamId } };
    
    const projects = await prisma.project.findMany({
      where,
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        team: {
          select: {
            id: true,
            name: true,
            role: true,
            avatar: true
          }
        },
        _count: {
          select: {
            tasks: true
          }
        }
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    });
    
    const total = await prisma.project.count({ where });
    
    return {
      projects,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }
  
  static async update(id, updateData) {
    const { teamIds, ...otherData } = updateData;
    
    const updateFields = {
      ...otherData,
      updatedAt: new Date()
    };
    
    if (teamIds) {
      updateFields.team = {
        set: teamIds.map(id => ({ id }))
      };
    }
    
    return await prisma.project.update({
      where: { id },
      data: updateFields,
      include: {
        client: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        team: {
          select: {
            id: true,
            name: true,
            role: true,
            avatar: true
          }
        }
      }
    });
  }
  
  static async delete(id) {
    return await prisma.project.delete({
      where: { id }
    });
  }
  
  static async getStats() {
    const total = await prisma.project.count();
    const active = await prisma.project.count({ where: { status: 'active' } });
    const completed = await prisma.project.count({ where: { status: 'completed' } });
    const onHold = await prisma.project.count({ where: { status: 'on_hold' } });
    
    return {
      total,
      active,
      completed,
      onHold,
      cancelled: total - active - completed - onHold
    };
  }
}

module.exports = Project;







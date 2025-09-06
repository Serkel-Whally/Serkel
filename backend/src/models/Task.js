const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

class Task {
  static async create(taskData) {
    const {
      title,
      description,
      projectId,
      assigneeId,
      status = 'todo',
      priority = 'medium',
      dueDate,
      estimatedHours
    } = taskData;
    
    const task = await prisma.task.create({
      data: {
        title,
        description,
        projectId,
        assigneeId,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        estimatedHours,
        actualHours: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            status: true
          }
        },
        assignee: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    });
    
    return task;
  }
  
  static async findById(id) {
    return await prisma.task.findUnique({
      where: { id },
      include: {
        project: {
          select: {
            id: true,
            name: true,
            status: true
          }
        },
        assignee: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        },
        timeEntries: {
          include: {
            user: {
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
    const { projectId, status, assigneeId, page = 1, limit = 10 } = filters;
    
    const where = {};
    if (projectId) where.projectId = projectId;
    if (status) where.status = status;
    if (assigneeId) where.assigneeId = assigneeId;
    
    const tasks = await prisma.task.findMany({
      where,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            status: true
          }
        },
        assignee: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        },
        _count: {
          select: {
            timeEntries: true
          }
        }
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    });
    
    const total = await prisma.task.count({ where });
    
    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }
  
  static async update(id, updateData) {
    const updateFields = {
      ...updateData,
      updatedAt: new Date()
    };
    
    if (updateData.dueDate) {
      updateFields.dueDate = new Date(updateData.dueDate);
    }
    
    return await prisma.task.update({
      where: { id },
      data: updateFields,
      include: {
        project: {
          select: {
            id: true,
            name: true,
            status: true
          }
        },
        assignee: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      }
    });
  }
  
  static async delete(id) {
    return await prisma.task.delete({
      where: { id }
    });
  }
  
  static async getStats() {
    const total = await prisma.task.count();
    const todo = await prisma.task.count({ where: { status: 'todo' } });
    const inProgress = await prisma.task.count({ where: { status: 'in_progress' } });
    const review = await prisma.task.count({ where: { status: 'review' } });
    const done = await prisma.task.count({ where: { status: 'done' } });
    
    return {
      total,
      todo,
      inProgress,
      review,
      done
    };
  }
  
  static async getProjectTasks(projectId) {
    return await prisma.task.findMany({
      where: { projectId },
      include: {
        assignee: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}

module.exports = Task;







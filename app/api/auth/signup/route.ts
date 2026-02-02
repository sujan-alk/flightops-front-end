import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, supabaseId, firstName, lastName, middleName, roleName } = body;

    if (!email || !supabaseId || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Email, supabaseId, firstName, and lastName are required' },
        { status: 400 }
      );
    }

    // Get the role ID - default to "Crew Member" if not specified
    const role = await prisma.admin_Roles.findUnique({
      where: { name: roleName || 'Crew Member' },
    });

    if (!role) {
      return NextResponse.json(
        { error: 'Invalid role specified' },
        { status: 400 }
      );
    }

    const user = await prisma.users.create({
      data: {
        email,
        supabaseId,
        firstName,
        middleName,
        lastName,
        roleId: role.id,
      },
      include: {
        role: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
    });

    return NextResponse.json({ user }, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating user:', error);

    // Handle Prisma unique constraint violation
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        const target = (error.meta?.target as string[]) || [];
        if (target.includes('email')) {
          return NextResponse.json(
            { error: 'An account with this email already exists' },
            { status: 409 }
          );
        }
        if (target.includes('supabaseId') || target.includes('supabase_id')) {
          return NextResponse.json(
            { error: 'This account is already registered' },
            { status: 409 }
          );
        }
      }
    }

    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

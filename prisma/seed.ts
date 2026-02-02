import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default admin roles
  const adminRole = await prisma.admin_Roles.upsert({
    where: { name: 'Admin' },
    update: {},
    create: {
      name: 'Admin',
      description: 'Full system administrator access',
      permissions: {
        canManageUsers: true,
        canManageFlights: true,
        canManageCurrency: true,
        canViewReports: true,
        canImportData: true,
      },
    },
  });

  const commanderRole = await prisma.admin_Roles.upsert({
    where: { name: 'Commander' },
    update: {},
    create: {
      name: 'Commander',
      description: 'Squadron commander with oversight capabilities',
      permissions: {
        canManageUsers: false,
        canManageFlights: true,
        canManageCurrency: true,
        canViewReports: true,
        canImportData: false,
      },
    },
  });

  const schedulerRole = await prisma.admin_Roles.upsert({
    where: { name: 'Scheduler' },
    update: {},
    create: {
      name: 'Scheduler',
      description: 'Flight scheduler with scheduling capabilities',
      permissions: {
        canManageUsers: false,
        canManageFlights: true,
        canManageCurrency: false,
        canViewReports: true,
        canImportData: false,
      },
    },
  });

  const crewMemberRole = await prisma.admin_Roles.upsert({
    where: { name: 'Crew Member' },
    update: {},
    create: {
      name: 'Crew Member',
      description: 'Standard crew member with view-only access',
      permissions: {
        canManageUsers: false,
        canManageFlights: false,
        canManageCurrency: false,
        canViewReports: false,
        canImportData: false,
      },
    },
  });

  console.log('✓ Created admin roles:', {
    admin: adminRole.id,
    commander: commanderRole.id,
    scheduler: schedulerRole.id,
    crewMember: crewMemberRole.id,
  });

  // Create some sample ranks
  const ranks = [
    { name: 'Captain', code: 'Capt', abbreviation: 'CPT' },
    { name: 'Major', code: 'Maj', abbreviation: 'MAJ' },
    { name: 'Lieutenant Colonel', code: 'Lt Col', abbreviation: 'LTC' },
    { name: 'Colonel', code: 'Col', abbreviation: 'COL' },
  ];

  for (const rank of ranks) {
    await prisma.ranks.upsert({
      where: { name: rank.name },
      update: {},
      create: rank,
    });
  }

  console.log('✓ Created ranks');

  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

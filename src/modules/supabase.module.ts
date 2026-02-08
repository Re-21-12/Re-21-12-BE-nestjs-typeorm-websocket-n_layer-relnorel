import { Global, Module } from '@nestjs/common';
import { createClient } from '@supabase/supabase-js';
import { PrismaModule } from './prisma.module';

@Global() // Lo hace disponible en toda la app sin re-importar
@Module({
  providers: [
    {
      provide: 'SUPABASE_CLIENT',
      useFactory: () => {
        const supabaseUrl = process.env.SUPABASE_URL;
        const supabaseKey = process.env.SUPABASE_KEY;

        if (!supabaseUrl || !supabaseKey) {
          throw new Error(
            'SUPABASE_URL and SUPABASE_KEY environment variables are required',
          );
        }

        return createClient(supabaseUrl, supabaseKey);
      },
    },
  ],
  exports: ['SUPABASE_CLIENT'],
  imports: [PrismaModule],
})
export class SupabaseModule {}

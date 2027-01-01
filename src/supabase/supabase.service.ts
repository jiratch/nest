import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import supabaseConfig from '../config/supabase.config.js';

@Injectable()
export class SupabaseService {
  private readonly anonClient: SupabaseClient;
  private readonly adminClient?: SupabaseClient;

  constructor(
    @Inject(supabaseConfig.KEY)
    private readonly config: ConfigType<typeof supabaseConfig>,
  ) {
    this.anonClient = createClient(this.config.url, this.config.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    if (this.config.serviceRoleKey) {
      this.adminClient = createClient(this.config.url, this.config.serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
    }
  }

  getClient(): SupabaseClient {
    return this.anonClient;
  }

  getAdminClient(): SupabaseClient {
    if (!this.adminClient) {
      throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured');
    }
    return this.adminClient;
  }

  // ใช้เมื่อมี JWT ของ user เพื่อเคารพ RLS ตามสิทธิ์ผู้ใช้นั้น
  createUserClient(accessToken: string): SupabaseClient {
    return createClient(this.config.url, this.config.anonKey, {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
}
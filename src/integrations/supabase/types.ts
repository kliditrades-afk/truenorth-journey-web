export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      bad_prop_rules: {
        Row: {
          bad_rule: string
          created_at: string
          disadvantage: string
          firm_logo: string | null
          firm_name: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bad_rule: string
          created_at?: string
          disadvantage: string
          firm_logo?: string | null
          firm_name: string
          id?: string
          updated_at?: string
        }
        Update: {
          bad_rule?: string
          created_at?: string
          disadvantage?: string
          firm_logo?: string | null
          firm_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          body: string
          cover_image_url: string | null
          created_at: string
          excerpt: string
          id: string
          is_published: boolean
          published_at: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          cover_image_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          capital_allocation: number | null
          certificate_type: string
          challenge_account_spend: number | null
          description: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          image_url: string | null
          is_system_upload: boolean | null
          payout_amount: number | null
          payout_processing_hours: number | null
          phase_type: Database["public"]["Enums"]["phase_type"]
          slug: string | null
          status: string
          uploaded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capital_allocation?: number | null
          certificate_type: string
          challenge_account_spend?: number | null
          description?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          image_url?: string | null
          is_system_upload?: boolean | null
          payout_amount?: number | null
          payout_processing_hours?: number | null
          phase_type?: Database["public"]["Enums"]["phase_type"]
          slug?: string | null
          status?: string
          uploaded_at?: string
          user_id?: string
        }
        Update: {
          capital_allocation?: number | null
          certificate_type?: string
          challenge_account_spend?: number | null
          description?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          image_url?: string | null
          is_system_upload?: boolean | null
          payout_amount?: number | null
          payout_processing_hours?: number | null
          phase_type?: Database["public"]["Enums"]["phase_type"]
          slug?: string | null
          status?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          session_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "chat_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_ratings: {
        Row: {
          created_at: string
          id: string
          message_id: string
          rating: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          rating: number
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          rating?: number
        }
        Relationships: [
          {
            foreignKeyName: "chat_ratings_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "chat_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      chatbot_faq: {
        Row: {
          answer: string
          category: string
          created_at: string
          id: string
          is_active: boolean
          keywords: string[]
          priority: number
          question: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category: string
          created_at?: string
          id?: string
          is_active?: boolean
          keywords?: string[]
          priority?: number
          question: string
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          id?: string
          is_active?: boolean
          keywords?: string[]
          priority?: number
          question?: string
          updated_at?: string
        }
        Relationships: []
      }
      chatbot_intents: {
        Row: {
          created_at: string
          description: string | null
          id: string
          intent_name: string
          is_active: boolean
          patterns: string[]
          priority: number
          response_template: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          intent_name: string
          is_active?: boolean
          patterns?: string[]
          priority?: number
          response_template?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          intent_name?: string
          is_active?: boolean
          patterns?: string[]
          priority?: number
          response_template?: string | null
        }
        Relationships: []
      }
      chatbot_knowledge: {
        Row: {
          category: string
          content: string
          created_at: string
          difficulty_level: string | null
          id: string
          is_active: boolean
          keywords: string[]
          subcategory: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          content: string
          created_at?: string
          difficulty_level?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          subcategory?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          difficulty_level?: string | null
          id?: string
          is_active?: boolean
          keywords?: string[]
          subcategory?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      chatbot_user_context: {
        Row: {
          context_key: string
          context_value: string
          created_at: string
          id: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          context_key: string
          context_value: string
          created_at?: string
          id?: string
          session_id: string
          updated_at?: string
        }
        Update: {
          context_key?: string
          context_value?: string
          created_at?: string
          id?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      discounts: {
        Row: {
          affiliate_link: string
          avg_payout_wait: string | null
          ceo: string | null
          created_at: string
          critical_rules: string[] | null
          description: string | null
          founded_date: string | null
          id: string
          logo_url: string | null
          partner_name: string
          promo_code: string
          propfirmmatch_rating: number | null
          propfirmmatch_status: string | null
          propfirmmatch_url: string | null
          slug: string | null
          team: string | null
          tech_stack: string | null
          trustpilot_rating: number | null
          trustpilot_status: string | null
          trustpilot_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_link: string
          avg_payout_wait?: string | null
          ceo?: string | null
          created_at?: string
          critical_rules?: string[] | null
          description?: string | null
          founded_date?: string | null
          id?: string
          logo_url?: string | null
          partner_name: string
          promo_code: string
          propfirmmatch_rating?: number | null
          propfirmmatch_status?: string | null
          propfirmmatch_url?: string | null
          slug?: string | null
          team?: string | null
          tech_stack?: string | null
          trustpilot_rating?: number | null
          trustpilot_status?: string | null
          trustpilot_url?: string | null
          updated_at?: string
        }
        Update: {
          affiliate_link?: string
          avg_payout_wait?: string | null
          ceo?: string | null
          created_at?: string
          critical_rules?: string[] | null
          description?: string | null
          founded_date?: string | null
          id?: string
          logo_url?: string | null
          partner_name?: string
          promo_code?: string
          propfirmmatch_rating?: number | null
          propfirmmatch_status?: string | null
          propfirmmatch_url?: string | null
          slug?: string | null
          team?: string | null
          tech_stack?: string | null
          trustpilot_rating?: number | null
          trustpilot_status?: string | null
          trustpilot_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      mentors: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          display_order: number
          free_material_label: string | null
          free_material_url: string | null
          handle: string | null
          id: string
          instagram_url: string | null
          is_active: boolean
          name: string
          specialty: string | null
          twitter_url: string | null
          updated_at: string
          website_url: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_order?: number
          free_material_label?: string | null
          free_material_url?: string | null
          handle?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          name: string
          specialty?: string | null
          twitter_url?: string | null
          updated_at?: string
          website_url?: string | null
          youtube_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          display_order?: number
          free_material_label?: string | null
          free_material_url?: string | null
          handle?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          name?: string
          specialty?: string | null
          twitter_url?: string | null
          updated_at?: string
          website_url?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      partner_banners: {
        Row: {
          badge_label: string | null
          created_at: string
          display_order: number
          headline: string | null
          html_link: string | null
          id: string
          image_square_url: string | null
          image_wide_url: string | null
          is_active: boolean
          name: string
          subheading: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge_label?: string | null
          created_at?: string
          display_order?: number
          headline?: string | null
          html_link?: string | null
          id?: string
          image_square_url?: string | null
          image_wide_url?: string | null
          is_active?: boolean
          name: string
          subheading?: string | null
          updated_at?: string
        }
        Update: {
          badge_label?: string | null
          created_at?: string
          display_order?: number
          headline?: string | null
          html_link?: string | null
          id?: string
          image_square_url?: string | null
          image_wide_url?: string | null
          is_active?: boolean
          name?: string
          subheading?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      prop_reviews: {
        Row: {
          account_allocation_hours: number | null
          affiliate_link: string | null
          created_at: string
          customer_support_rating: number | null
          execution_speed_rating: number | null
          id: string
          logo_url: string | null
          overall_rating: number | null
          payout_processing_days: number | null
          payout_speed_rating: number | null
          prop_firm_name: string
          rank: number
          review: string
          rules_rating: number | null
          slippage_rating: number | null
          spreads_rating: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_allocation_hours?: number | null
          affiliate_link?: string | null
          created_at?: string
          customer_support_rating?: number | null
          execution_speed_rating?: number | null
          id?: string
          logo_url?: string | null
          overall_rating?: number | null
          payout_processing_days?: number | null
          payout_speed_rating?: number | null
          prop_firm_name: string
          rank: number
          review: string
          rules_rating?: number | null
          slippage_rating?: number | null
          spreads_rating?: number | null
          updated_at?: string
        }
        Update: {
          account_allocation_hours?: number | null
          affiliate_link?: string | null
          created_at?: string
          customer_support_rating?: number | null
          execution_speed_rating?: number | null
          id?: string
          logo_url?: string | null
          overall_rating?: number | null
          payout_processing_days?: number | null
          payout_speed_rating?: number | null
          prop_firm_name?: string
          rank?: number
          review?: string
          rules_rating?: number | null
          slippage_rating?: number | null
          spreads_rating?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      study_materials: {
        Row: {
          author_image_url: string | null
          author_name: string | null
          category: string
          created_at: string
          description: string | null
          display_order: number
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          is_active: boolean
          slug: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_image_url?: string | null
          author_name?: string | null
          category?: string
          created_at?: string
          description?: string | null
          display_order?: number
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          is_active?: boolean
          slug?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_image_url?: string | null
          author_name?: string | null
          category?: string
          created_at?: string
          description?: string | null
          display_order?: number
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          is_active?: boolean
          slug?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_system_user_id: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      phase_type: "challenge" | "funded"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      phase_type: ["challenge", "funded"],
    },
  },
} as const

import { supabase } from '#lib/supabase';
import { error } from '@sveltejs/kit';

export async function load({ depends }) {
    depends('feed');
    const { data, error: supabaseError } = await supabase.from('feed').select().limit(15);

    if (supabaseError) {
        throw error(500, supabaseError.message);
    }

    return { feed: data ?? [] };
}
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import  supabase from "../utils/supabase";

export const signupUser = createAsyncThunk(
    'user/signup',
    async ({ email, password,fullName }, { rejectWithValue }) => {
        try{
            const { user:existingUser, error:existingUserError } = await supabase
                .from('Users')
                .select('email')
                .eq('email', email)
                .single();
            
                if(existingUserError){
                    throw existingUserError;
                }
                if(existingUser){
                    throw new Error('Email already in use');
                }

                const {user, error} = await supabase
                    .from('Users')
                    .insert([{ email, password, fullName }])
                    .select()
                    .single();
                if(error) throw error;
                return user;
        }catch(error){
            return rejectWithValue(error.message);
        }
    }
);


export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const { data, error } = await supabase
                .from('User')
                .select('*')
                .eq('email', email)
                .eq('password', password) // Basic check
                .single();

            if (error || !data) throw new Error('Invalid credentials');
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


export const userSlice = createSlice({
    name: 'user',
    initialState: {
        user: JSON.parse(localStorage.getItem('user')) || null, // Persist basic auth
        loading: false,
        error: null,
    },
    reducers: {
        setUser: (state,action) => {
            state.user = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(signupUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(signupUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                localStorage.setItem('user', JSON.stringify(action.payload));
            })
            .addCase(signupUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                localStorage.setItem('user', JSON.stringify(action.payload));
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                localStorage.removeItem('user');
            });
    }
})
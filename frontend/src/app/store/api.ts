import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { 
  Proposal, 
  ProposalCalculationFullResult,
  ProposalCalculationResult,
 } from '../types/proposal';
import type { Client } from '../types/client';
import type { LaborChargeProvision } from '../types/LaborChargeProvision'; 
import type { RegionalLaborBenefit } from '../types/RegionalLaborBenefit';

// const VITE_BFF_API_URL = import.meta.env.VITE_BFF_API_URL || 'http://localhost:4000';

// Base API configuration
export const proposalsApi = createApi({
  reducerPath: 'proposalsApi',
  //baseQuery: fetchBaseQuery({  baseUrl: VITE_BFF_API_URL }),
    //baseUrl: fetchBaseQuery({ baseUrl: VITE_BFF_API_URL }),
    //prepareHeaders: (headers) => {
      // Adicione headers de autenticação aqui se necessário
      // const token = localStorage.getItem('token');
      // if (token) {
      //   headers.set('authorization', `Bearer ${token}`);
      // }
    //  return headers;
    //},
  //}),
  baseQuery: fetchBaseQuery({  baseUrl: '/' }),
  tagTypes: ['Proposal', 'Client', 'LaborCharge', 'RegionalBenefit'],
  endpoints: (builder) => ({
    // GET: Listar todas as propostas
    getProposals: builder.query<Proposal[], void>({
      query: () => '/bff/proposals',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Proposal' as const, id })),
              { type: 'Proposal', id: 'LIST' },
            ]
          : [{ type: 'Proposal', id: 'LIST' }],
    }),

    // GET: Buscar proposta por ID
    getProposalById: builder.query<Proposal, string>({
      query: (id) => `/bff/proposals/${id}`,
      providesTags: (result, error, id) => [{ type: 'Proposal', id }],
    }),

    // POST: Criar nova proposta
    createProposal: builder.mutation<Proposal, Partial<Proposal>>({
      query: (body) => ({
        url: '/bff/proposals',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Proposal', id: 'LIST' }],
    }),

    // PUT: Atualizar proposta existente
    updateProposal: builder.mutation<Proposal, { id: string; data: Partial<Proposal> }>({
      query: ({ id, data }) => ({
        url: `/bff/proposals/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Proposal', id },
        { type: 'Proposal', id: 'LIST' },
      ],
    }),

    // PATCH: Atualizar status da proposta
    updateProposalStatus: builder.mutation<
      Proposal,
      { id: string; status: Proposal['status'] }
    >({
      query: ({ id, status }) => ({
        url: `/bff/proposals/${id}/status`,
        method: 'PATCH',
        body: { status },
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Proposal', id },
        { type: 'Proposal', id: 'LIST' },
      ],
    }),

    // DELETE: Deletar proposta
    deleteProposal: builder.mutation<void, string>({
      query: (id) => ({
        url: `/bff/proposals/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Proposal', id: 'LIST' }],
    }),

    // POST: Duplicar proposta
    duplicateProposal: builder.mutation<Proposal, string>({
      query: (id) => ({
        url: `/bff/proposals/${id}/duplicate`,
        method: 'POST',
      }),
      invalidatesTags: [{ type: 'Proposal', id: 'LIST' }],
    }),

    // Clients endpoints
    getClients: builder.query<Client[], void>({
      query: () => '/bff/clients',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Client' as const, id })),
              { type: 'Client', id: 'LIST' },
            ]
          : [{ type: 'Client', id: 'LIST' }],
    }),

    getProposalCalculations: builder.query<ProposalCalculationResult, string>({
      query: (id) => `/bff/proposals/${id}/calculate`,
      providesTags: (result, error, id) => [{ type: 'Proposal' as const, id }],
    }),

    getProposalCalculationFull: builder.query<ProposalCalculationFullResult, string>({
      query: (id) => `/bff/proposals/${id}/calculate-full`,
      providesTags: (result, error, id) => [{ type: 'Proposal' as const, id }],
    }),

    getLaborChargeProvisions: builder.query<LaborChargeProvision[], { empresa: string; tipoContrato: string }>({
      query: ({ empresa, tipoContrato }) => 
        `/bff/labor-charge-provisions/by-empresa-tipo-contrato?empresa=${encodeURIComponent(empresa)}&tipoContrato=${encodeURIComponent(tipoContrato)}`,
      providesTags: [{ type: 'LaborCharge' as const, id: 'LIST' }],
    }),

    getRegionalLaborBenefits: builder.query<RegionalLaborBenefit[], void>({
      query: () => '/bff/regional-labor-benefits',
      providesTags: [{ type: 'RegionalBenefit' as const, id: 'LIST' }],
    }),

    createClient: builder.mutation<Client, Omit<Client, 'id' | 'createdAt' | 'updatedAt'>>({
      query: (newClient) => ({
        url: '/bff/clients',
        method: 'POST',
        body: newClient,
      }),
      invalidatesTags: [{ type: 'Client', id: 'LIST' }],
    }),

    updateClient: builder.mutation<Client, Partial<Client> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/bff/clients/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Client', id },
        { type: 'Client', id: 'LIST' },
      ],
    }),

    deleteClient: builder.mutation<void, string>({
      query: (id) => ({
        url: `/bff/clients/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Client', id: 'LIST' }],
    }),

    // POST: Exportar propostas selecionadas
    exportProposals: builder.mutation<Blob, string[]>({
      query: (ids) => ({
        url: '/bff/proposals/export',
        method: 'POST',
        body: { ids },
        responseHandler: (response) => response.blob(),
      }),
    }),
  }),
});

export const {
  useGetProposalsQuery,
  useGetProposalByIdQuery,
  useGetProposalCalculationsQuery,
  useGetProposalCalculationFullQuery,
  useGetLaborChargeProvisionsQuery,
  useGetRegionalLaborBenefitsQuery,
  useCreateProposalMutation,
  useUpdateProposalMutation,
  useUpdateProposalStatusMutation,
  useDeleteProposalMutation,
  useDuplicateProposalMutation,
  useExportProposalsMutation,
  useGetClientsQuery,
  useCreateClientMutation,
  useUpdateClientMutation,
  useDeleteClientMutation,
} = proposalsApi;


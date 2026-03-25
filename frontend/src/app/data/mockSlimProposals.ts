import type { ProposalSlim } from '../components/ProposalDataGrid';

export const mockSlimProposals: ProposalSlim[] = [
  {
    "empresa": "EVER TRADE",
    "revisao": "Rev00",
    "cenario": "90DDL",
    "tipoContrato": "TP",
    "tempoContratoMeses": 12,
    "client": {
      "id": "fec6b758-d020-430a-909f-eae1b203cdbd"
    },
    "id": "296357e1-9af7-4762-9fc1-480207bddb9f",
    "status": "draft",
    "createdAt": "2026-03-24T18:47:47.844Z",
    "updatedAt": "2026-03-24T18:47:47.844Z"
  },
  {
    "empresa": "AMBEV",
    "revisao": "Rev01",
    "cenario": "60DDL",
    "tipoContrato": "SMP",
    "tempoContratoMeses": 24,
    "client": {
      "id": "client-123"
    },
    "id": "proposal-456",
    "status": "approved",
    "createdAt": "2026-03-20T10:00:00.000Z",
    "updatedAt": "2026-03-21T15:30:00.000Z"
  }
];


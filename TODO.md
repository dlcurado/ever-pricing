# Proposal Calculation UI Implementation

Current Step: 1/8

## Plan Steps

### 1. [x] Project docs review + TODO.md created
### 2. [ ] Add RTK queries for labor charges & regional benefits
### 3. [ ] Update ProposalCalculationPage.tsx
### 4. [ ] Create ProposalHeader.tsx
### 5. [ ] Create MonthSelector.tsx
### 6. [ ] Create ProposalCalculationTable.tsx (Table, sticky, service)
### 7. [ ] Create ProposalPLSummary.tsx
### 8. [ ] Test & complete

Business Logic:
- Table cell: sum(LaborChargeProvision * baseSalary) + RegionalLaborBenefit + CostItem * headcount
- Carry-forward headcount via service.getHeadcountByMonth

Dependencies: MUI, RTK Query, proposalCalculatorService.ts


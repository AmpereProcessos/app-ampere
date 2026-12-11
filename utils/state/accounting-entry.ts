import { TAuthSession } from "@/lib/authentication/types";
import { useCallback, useState } from "react";
import { z } from "zod";
import { AccountingEntriesSchema, FinancialTransactionSchema } from "../schemas/finances";
import { zodTypeError } from "@/lib/zod-errors";

const AccountingEntryStateSchema = z.object({
  entry: AccountingEntriesSchema,
  entryFinancialTransactions: z.array(
    FinancialTransactionSchema.omit({ lancamentoContabil: true, autor: true }).extend({
      id: z
        .string({
          error: zodTypeError({ required: "ID da transação financeira não informado.", invalidType: "Tipo inválido para o ID da transação financeira." }),
        })
        .optional()
        .nullable(),
      deletar: z
        .boolean({
          error: zodTypeError({ required: "Deletar não informado.", invalidType: "Tipo inválido para o deletar." }),
        })
        .optional()
        .nullable(),
    }),
  ),
});

export type TAccountingEntryState = z.infer<typeof AccountingEntryStateSchema>;

type UseAccountingEntryStateParams = {
  session: TAuthSession;
  initialState?: Partial<TAccountingEntryState>;
};

function getDefaultEntryState(session: TAuthSession): TAccountingEntryState {
  return {
    entry: {
      titulo: "",
      anotacoes: "",
      contaDebito: {
        id: "",
        nome: "",
      },
      contaCredito: {
        id: "",
        nome: "",
      },
      valor: 0,
      valorPrevisto: 0,
      dataCompetencia: new Date().toISOString(),
      autor: {
        id: session.user.id,
        nome: session.user.nome,
        avatar_url: session.user.avatar_url,
      },
      dataInsercao: new Date().toISOString(),
      projeto: null,
    },
    entryFinancialTransactions: [],
  };
}

export function useAccountingEntryState({ session, initialState }: UseAccountingEntryStateParams) {
  const defaultState = getDefaultEntryState(session);
  const [state, setState] = useState<TAccountingEntryState>({
    entry: initialState?.entry ?? defaultState.entry,
    entryFinancialTransactions:
      initialState?.entryFinancialTransactions ?? defaultState.entryFinancialTransactions,
  });

  const updateEntry = useCallback((changes: Partial<TAccountingEntryState["entry"]>) => {
    setState((prev) => ({
      ...prev,
      entry: { ...prev.entry, ...changes },
    }));
  }, []);

  const addFinancialTransaction = useCallback(
    (transaction: TAccountingEntryState["entryFinancialTransactions"][number]) => {
      setState((prev) => ({
        ...prev,
        entryFinancialTransactions: [...prev.entryFinancialTransactions, transaction],
      }));
    },
    [],
  );

  const updateFinancialTransaction = useCallback(
    ({
      index,
      changes,
    }: {
      index: number;
      changes: Partial<TAccountingEntryState["entryFinancialTransactions"][number]>;
    }) => {
      setState((prev) => ({
        ...prev,
        entryFinancialTransactions: prev.entryFinancialTransactions.map((t, i) =>
          i === index ? { ...t, ...changes } : t,
        ),
      }));
    },
    [],
  );

  const removeFinancialTransaction = useCallback((index: number) => {
    setState((prev) => {
      const target = prev.entryFinancialTransactions[index];
      if (!target) return prev;
      if (!target.id) {
        return {
          ...prev,
          entryFinancialTransactions: prev.entryFinancialTransactions.filter((_, i) => i !== index),
        };
      }
      return {
        ...prev,
        entryFinancialTransactions: prev.entryFinancialTransactions.map((item, i) =>
          i === index ? { ...item, deletar: true } : item,
        ),
      };
    });
  }, []);

  const redefineFinancialTransactions = useCallback(
    (next: TAccountingEntryState["entryFinancialTransactions"]) => {
      setState((prev) => ({
        ...prev,
        entryFinancialTransactions: next,
      }));
    },
    [],
  );
  const redefineState = useCallback((newState: TAccountingEntryState) => {
    setState(newState);
  }, []);

  const resetState = useCallback(() => {
    setState(getDefaultEntryState(session));
  }, [session]);

  return {
    state,
    updateEntry,
    addFinancialTransaction,
    updateFinancialTransaction,
    removeFinancialTransaction,
    redefineFinancialTransactions,
    redefineState,
    resetState,
  };
}

export type TUseAccountingEntryState = ReturnType<typeof useAccountingEntryState>;

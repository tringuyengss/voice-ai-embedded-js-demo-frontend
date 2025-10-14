declare class AICalling {
  constructor(config: {
    publicApiKey: string;
    formSelector: string;
    isMultiStep: boolean;
    debug: boolean;
    fieldMapping: Record<string, string>;
  });

  getFormState(): {
    company_name: string;
    full_name: string;
    phone: string;
    email: string;
  };
}

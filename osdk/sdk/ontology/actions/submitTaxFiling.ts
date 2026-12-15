import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTaxFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountDue: {
      displayName: 'AmountDue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingPeriod: {
      displayName: 'FilingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPaid: {
      displayName: 'IsPaid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastFilingDate: {
      displayName: 'LastFilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    taxReferenceNumber: {
      displayName: 'TaxReferenceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submits a tax filing to BURA and records the filing period, amount due, and submission timestamp.
   */
  export interface Params {
    readonly amountDue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPaid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastFilingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly taxReferenceNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a tax filing to BURA and records the filing period, amount due, and submission timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTaxFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTaxFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a tax filing to BURA and records the filing period, amount due, and submission timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} amountDue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filingPeriod
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastFilingDate]
 * @param {ActionParam.PrimitiveType<"string">} taxReferenceNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTaxFiling extends ActionDefinition<submitTaxFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTaxFiling';
    description: 'Submits a tax filing to BURA and records the filing period, amount due, and submission timestamp.';
    displayName: 'Submit Tax Filing';
    modifiedEntities: {
      TaxFilingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTaxFiling.ParamsDefinition;
    rid: 'ri.action.submit-tax-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tax-filing';

    signatures: submitTaxFiling.Signatures;
  };
  apiName: 'submitTaxFiling';
  type: 'action';
  unsanitizedApiName: 'submit-tax-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTaxFiling: submitTaxFiling = {
  apiName: 'submitTaxFiling',
  type: 'action',
  unsanitizedApiName: 'submit-tax-filing',
  osdkMetadata: $osdkMetadata,
};

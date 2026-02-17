import { IExecuteFunctions } from 'n8n-core';
import {
    IDataObject,
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
} from 'n8n-workflow';

export class AlertHub implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'AlertHub',
        name: 'alertHub',
        icon: 'file:logo.png',
        group: ['transform'],
        version: 1,
        description: 'Send alerts to AlertHub',
        defaults: {
            name: 'AlertHub',
        },
        inputs: ['main'],
        outputs: ['main'],
        credentials: [],
        properties: [
            {
                displayName: 'Project Secret Key',
                name: 'ah_key',
                type: 'string',
                default: '',
                placeholder: 'e.g. sk_live_...',
                required: true,
                typeOptions: {
                    password: true,
                },
                description: 'Your project secret key',
            },
            {
                displayName: 'Event Title',
                name: 'ah_title',
                type: 'string',
                default: '',
                placeholder: 'e.g. User Signed Up',
                required: true,
                description: 'Brief summary of the event',
            },
            {
                displayName: 'Detailed Context',
                name: 'ah_description',
                type: 'string',
                default: '',
                typeOptions: {
                    rows: 4,
                },
                description: 'Detailed context of the event',
            },
            {
                displayName: 'Level',
                name: 'ah_level',
                type: 'options',
                options: [
                    {
                        name: 'Info',
                        value: 'info',
                    },
                    {
                        name: 'Warning',
                        value: 'warning',
                    },
                    {
                        name: 'Critical',
                        value: 'critical',
                    },
                ],
                default: 'info',
                description: 'Severity level of the alert',
            },
            {
                displayName: 'Source',
                name: 'ah_source',
                type: 'string',
                default: '',
                placeholder: 'e.g. n8n',
                description: 'Source identifier',
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const returnData: IDataObject[] = [];

        for (let i = 0; i < items.length; i++) {
            const ah_key = this.getNodeParameter('ah_key', i) as string;
            const ah_title = this.getNodeParameter('ah_title', i) as string;
            const ah_description = this.getNodeParameter('ah_description', i) as string;
            const ah_level = this.getNodeParameter('ah_level', i) as string;
            const ah_source = this.getNodeParameter('ah_source', i) as string;

            const body = {
                ah_key,
                ah_title,
                ah_description,
                ah_level,
                ah_source,
            };

            const options = {
                method: 'POST',
                body,
                uri: 'https://chsqsnztgukzryhoxcxb.supabase.co/functions/v1/ingest-alert',
                json: true,
            };

            try {
                const response = await this.helpers.request(options);
                returnData.push(response);
            } catch (error: any) {
                if (this.continueOnFail()) {
                    returnData.push({ error: error.message });
                } else {
                    throw error;
                }
            }
        }

        return [this.helpers.returnJsonArray(returnData)];
    }
}

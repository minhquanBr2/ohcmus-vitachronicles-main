import { BaseComponentProps } from 'types';

export type tabFilter = 'timeline' | 'location' | 'similar';

export type TimelineSectionProps = Omit<BaseComponentProps, 'children'> & {
  imageId: string;
  model: 'LSC_blip768' | 'LSC_clip768' | 'LSC_ensemble';
};

export type SearchRelatedRes = {
    status: string;
    mode: string;
    results: [{
        cluster_name: string;
        image_list: [
            {
            id: string;
            path: string;
            name: string;
            location: string;
            }
        ];
    }];
    display_name: string;
};

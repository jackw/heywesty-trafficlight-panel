import { ThresholdsMode } from '@grafana/data';
import { render, screen } from '@testing-library/react';
import React from 'react';

import { LIGHTS_DATA_RESULT_STATUSES } from '../constants';
import TrafficLightFeedback from './TrafficLightFeedback';

const invalidThresholds = {
  mode: ThresholdsMode.Absolute,
  steps: [{ value: -Infinity, color: 'green' }],
};

describe('TrafficLightFeedback', () => {
  it('shows the invalid thresholds message when thresholds are incorrect', () => {
    render(
      <TrafficLightFeedback
        status={LIGHTS_DATA_RESULT_STATUSES.IncorrectThresholds}
        invalidThresholds={invalidThresholds}
      />
    );

    expect(screen.getByText('Invalid thresholds')).toBeInTheDocument();
  });

  it('renders nothing for a success status', () => {
    const { container } = render(<TrafficLightFeedback status={LIGHTS_DATA_RESULT_STATUSES.Success} />);

    expect(container).toBeEmptyDOMElement();
  });
});

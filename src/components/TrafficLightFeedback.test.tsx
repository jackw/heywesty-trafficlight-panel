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

  it('shows the invalid thresholds message when no thresholds are defined', () => {
    render(<TrafficLightFeedback status={LIGHTS_DATA_RESULT_STATUSES.IncorrectThresholds} />);

    expect(screen.getByText('Invalid thresholds')).toBeInTheDocument();
    expect(screen.getAllByText('Threshold not configured')).toHaveLength(3);
  });

  it('renders nothing for a success status', () => {
    const { container } = render(<TrafficLightFeedback status={LIGHTS_DATA_RESULT_STATUSES.Success} />);

    expect(container).toBeEmptyDOMElement();
  });
});

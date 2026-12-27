// Internal registry test helpers; public legacy registry APIs were removed in 2.0.
import {
  _clearRegistryInternal as clearRegistry,
  _getAllSignalsInternal as getAllSignals,
  _getSignalInfoInternal as getSignalInfo,
  _getStateTimelineInternal as getStateTimeline,
  _nameSignalInternal as nameSignal,
  _onStateChangeInternal as onStateChange,
  _registerSignalInternal as registerSignal,
} from '../src/registry';

export {
  clearRegistry,
  getAllSignals,
  getSignalInfo,
  getStateTimeline,
  nameSignal,
  onStateChange,
  registerSignal,
};

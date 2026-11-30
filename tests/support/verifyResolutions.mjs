/**
 * Has every resolution the tests make written as prepared data and read back before it is used, so the whole suite checks that a prepared resolution evaluates as the one written
 */
import { ResolutionCodec } from '#nexo/language/ResolutionCodec.mjs';

ResolutionCodec.verifyEveryResolution();

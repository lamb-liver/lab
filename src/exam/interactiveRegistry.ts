import { lazy, type ComponentType } from 'react';

type RootProps = { locale?: 'en' };

export const examRootBySlug = {
  'imo-2019-5-coins': lazy(() => import('../components/exam/CoinsExamRoot')),
  'imo-2024-5-turbo': lazy(() => import('../components/exam/TurboExamRoot')),
  'imo-2001-2-radicals': lazy(() => import('../components/exam/RadicalsExamRoot')),
  'imo-2020-3-pebbles': lazy(() => import('../components/exam/PebblesExamRoot')),
  'imo-2011-2-windmill': lazy(() => import('../components/exam/WindmillExamRoot')),
  'amc12a-2024-20-random-points-area-probability': lazy(
    () => import('../components/exam/RandomPointsAreaProbabilityExamRoot'),
  ),
  'amc12a-2025-16-bisector-altitude': lazy(() => import('../components/exam/BisectorAltitudeExamRoot')),
  'amc12a-2025-22-cube-pyramids': lazy(() => import('../components/exam/CubePyramidsExamRoot')),
  'amc12b-2023-21-lampshade-shortest-path': lazy(() => import('../components/exam/LampshadeShortestPathExamRoot')),
  'amc12b-2024-19-rotated-hexagon': lazy(() => import('../components/exam/RotatedHexagonExamRoot')),
  'amc12b-2025-21-supplementary-triangles': lazy(
    () => import('../components/exam/SupplementaryTrianglesExamRoot'),
  ),
  'amc12b-2025-25-concentric-circles-equilateral': lazy(
    () => import('../components/exam/ConcentricCirclesEquilateralExamRoot'),
  ),
  'ast-111-complex-unit-circle': lazy(() => import('../components/exam/ComplexUnitCircleExamRoot')),
  'ast-111-parabola-focal-chord-directrix-projection': lazy(
    () => import('../components/exam/ParabolaFocalChordDirectrixProjectionExamRoot'),
  ),
  'ast-112-isosceles-120-construction': lazy(
    () => import('../components/exam/Isosceles120ConstructionExamRoot'),
  ),
  'ast-113-augmented-matrix-row-operations': lazy(
    () => import('../components/exam/AugmentedMatrixRowOperationsExamRoot'),
  ),
  'ast-113-geometric-distribution': lazy(() => import('../components/exam/GeometricDistributionExamRoot')),
  'ast-114-solid-of-revolution': lazy(() => import('../components/exam/SolidOfRevolutionExamRoot')),
  'ast-114-plane-parallel-line-distance': lazy(
    () => import('../components/exam/PlaneParallelLineDistanceExamRoot'),
  ),
  'ast-114-parallelogram-direction-area': lazy(
    () => import('../components/exam/ParallelogramDirectionAreaExamRoot'),
  ),
  'ast-115-circle-two-lines-tangent': lazy(() => import('../components/exam/CircleTwoLinesTangentExamRoot')),
  'gaokao-2024-i-cone-cylinder-lateral': lazy(() => import('../components/exam/ConeCylinderLateralExamRoot')),
  'gaokao-2025-i-distinct-balls-expectation': lazy(() => import('../components/exam/DistinctBallsExpectationExamRoot')),
  'gaokao-2025-i-log-offset-order': lazy(() => import('../components/exam/LogOffsetOrderExamRoot')),
  'gaokao-2026-i-tower-pairing': lazy(() => import('../components/exam/TowerPairingExamRoot')),
  'gaokao-2026-i-three-circles-chords': lazy(() => import('../components/exam/ThreeCirclesChordsExamRoot')),
  'gaokao-2026-i-ellipse-slope-product': lazy(() => import('../components/exam/EllipseSlopeProductExamRoot')),
  'gaokao-2026-i-max-value-parameter': lazy(() => import('../components/exam/MaxValueParameterExamRoot')),
  'gaokao-2026-i-even-sine-phase': lazy(() => import('../components/exam/EvenSinePhaseExamRoot')),
  'gaokao-2024-i-card-matching': lazy(() => import('../components/exam/CardMatchingExamRoot')),
  'gaokao-2025-i-ultrasound-independence-test': lazy(() => import('../components/exam/IndependenceTestExamRoot')),
  'gaokao-2022-i-pyramid-in-sphere-volume': lazy(() => import('../components/exam/PyramidInSphereVolumeExamRoot')),
  'gaokao-2023-i-cube-container': lazy(() => import('../components/exam/CubeContainerExamRoot')),
  'gaokao-2023-ii-screening-threshold': lazy(() => import('../components/exam/ScreeningThresholdExamRoot')),
  'gaokao-2024-i-distance-product-curve': lazy(() => import('../components/exam/DistanceProductCurveExamRoot')),
  'gaokao-2024-i-sum-difference-cosine': lazy(() => import('../components/exam/SumDifferenceCosineExamRoot')),
  'gaokao-2024-ii-log-sign-line': lazy(() => import('../components/exam/LogSignLineExamRoot')),
  'gaokao-2025-ii-two-point-lead': lazy(() => import('../components/exam/TwoPointLeadExamRoot')),
  'gaokao-2024-ii-two-stage-shooting': lazy(() => import('../components/exam/TwoStageShootingExamRoot')),
  'gaokao-2024-i-log-symmetry-center': lazy(() => import('../components/exam/LogSymmetryCenterExamRoot')),
  'gsat-112-rotation-composition': lazy(() => import('../components/exam/RotationCompositionExamRoot')),
  'gsat-112-sinusoid-superposition': lazy(() => import('../components/exam/SinusoidSuperpositionExamRoot')),
  'gsat-112-skew-line-distance': lazy(() => import('../components/exam/SkewLineDistanceExamRoot')),
  'gsat-114-cubic-symmetry-center': lazy(() => import('../components/exam/CubicSymmetryCenterExamRoot')),
  'gsat-115-parabola-restricted-translation': lazy(
    () => import('../components/exam/ParabolaRestrictedTranslationExamRoot'),
  ),
} satisfies Record<string, ComponentType<RootProps>>;

export type ExamInteractiveSlug = keyof typeof examRootBySlug;
export const examInteractiveSlugs = Object.keys(examRootBySlug) as ExamInteractiveSlug[];

export function isExamInteractive(slug: string): slug is ExamInteractiveSlug {
  return Object.hasOwn(examRootBySlug, slug);
}

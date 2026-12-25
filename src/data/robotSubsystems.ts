export interface RobotSubsystem {
  id: string
  name: string
  /** Concise editable explanation shown next to the leader arrow */
  summary: string
  /** Target point inside /images/robot.png (0-100 percentage) */
  targetX: number
  targetY: number
}

/**
 * Editable robot subsystem annotations mapped directly to /images/robot.png.
 * Ordered top-to-bottom by targetY so desktop leader arrows stay parallel and
 * never cross. Adjust targetX/targetY (0-100%), names, or summaries anytime.
 */
export const ROBOT_SUBSYSTEMS: RobotSubsystem[] = [
  {
    id: 'control-spine',
    name: 'Dual REV Hub Electronics',
    summary:
      'Vertically mounted REV Control & Expansion Hubs keep wiring compact and accessible.',
    targetX: 60.5,
    targetY: 16.5,
  },
  {
    id: 'shooter',
    name: 'Dual-Wheel Flywheel Shooter',
    summary:
      'Twin treaded flywheels powered by a direct-drive motor launch indexed game pieces.',
    targetX: 44.5,
    targetY: 39.5,
  },
  {
    id: 'transfer',
    name: 'Elastic Band Transfer',
    summary:
      'Criss-crossed orange surgical bands grip and guide pieces cleanly to the shooter.',
    targetX: 53,
    targetY: 54,
  },
  {
    id: 'drivetrain',
    name: 'Mecanum Drivetrain',
    summary:
      'Four corner goBILDA Mecanum wheels deliver full omnidirectional strafing.',
    targetX: 81.5,
    targetY: 72,
  },
  {
    id: 'intake',
    name: 'Active Ground Intake',
    summary:
      'Front gear-driven roller bar sweeps game elements off the floor into the bed.',
    targetX: 52,
    targetY: 78.5,
  },
]
